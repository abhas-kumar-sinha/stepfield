import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const ALG = "aes-256-gcm";
const KEY_BYTES = 32;
const IV_BYTES = 12;

export type KekRing = ReadonlyMap<number, Buffer>;

export interface EncryptedEnvelopeRecord {
  encryptedPayload: string;
  wrappedDek: string;
  kmsKeyVersion: number;
}

export interface VaultAadContext {
  organizationId: string;
  provider: string;
  externalAccountId?: string | null;
}

interface SerializedCipher {
  v: 1;
  alg: "aes-256-gcm";
  iv: string;
  tag: string;
  ct: string;
}

interface SerializedWrappedDek extends SerializedCipher {
  kekVersion: number;
}

/**
 * Generates a fresh 256-bit base64-encoded Key Encryption Key (KEK).
 * Use only for initial secret provisioning or key rotation.
 */
export function generateKekBase64(): string {
  return randomBytes(KEY_BYTES).toString("base64");
}

function decodeKek(base64: string, label: string): Buffer {
  const buf = Buffer.from(base64.trim(), "base64");
  if (buf.length !== KEY_BYTES) {
    throw new Error(
      `[stepfield/crypto] ${label} must decode to exactly ${KEY_BYTES} bytes (got ${buf.length}).`,
    );
  }
  return buf;
}

export function parseKekRing(params: {
  currentVersion: number;
  currentKekBase64: string;
  previousKeysJson?: string;
}): Map<number, Buffer> {
  if (!Number.isInteger(params.currentVersion) || params.currentVersion < 1) {
    throw new Error("[stepfield/crypto] currentVersion must be a positive integer.");
  }

  const ring = new Map<number, Buffer>();
  ring.set(
    params.currentVersion,
    decodeKek(params.currentKekBase64, `KEK v${params.currentVersion}`),
  );

  if (params.previousKeysJson?.trim()) {
    const parsed = JSON.parse(params.previousKeysJson) as Record<string, string>;
    for (const [verRaw, keyB64] of Object.entries(parsed)) {
      const ver = Number(verRaw);
      if (!Number.isInteger(ver) || ver < 1) {
        throw new Error(`[stepfield/crypto] Invalid previous KEK version "${verRaw}".`);
      }
      if (!ring.has(ver)) {
        ring.set(ver, decodeKek(keyB64, `KEK v${ver}`));
      }
    }
  }

  return ring;
}

/**
 * Binds ciphertext and wrapped DEK cryptographically to the exact tenant,
 * provider, and external account so database row swaps fail GCM verification.
 */
export function buildVaultAad(ctx: VaultAadContext): string {
  return JSON.stringify([
    "stepfield.vault.v1",
    ctx.organizationId,
    ctx.provider,
    ctx.externalAccountId ?? null,
  ]);
}

function aesGcmEncrypt(
  plaintext: Buffer,
  key: Buffer,
  aad: string,
): SerializedCipher {
  const iv = randomBytes(IV_BYTES);
  const cipher = createCipheriv(ALG, key, iv);
  cipher.setAAD(Buffer.from(aad, "utf8"));
  const ct = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();
  return {
    v: 1,
    alg: ALG,
    iv: iv.toString("base64"),
    tag: tag.toString("base64"),
    ct: ct.toString("base64"),
  };
}

function aesGcmDecrypt(
  payload: SerializedCipher,
  key: Buffer,
  aad: string,
): Buffer {
  if (payload.v !== 1 || payload.alg !== ALG) {
    throw new Error("[stepfield/crypto] Unsupported ciphertext envelope format.");
  }
  const decipher = createDecipheriv(
    ALG,
    key,
    Buffer.from(payload.iv, "base64"),
  );
  decipher.setAAD(Buffer.from(aad, "utf8"));
  decipher.setAuthTag(Buffer.from(payload.tag, "base64"));
  return Buffer.concat([
    decipher.update(Buffer.from(payload.ct, "base64")),
    decipher.final(),
  ]);
}

/**
 * Envelope-encrypts a UTF-8 secret with a fresh per-row 256-bit DEK wrapped by
 * the active KEK from `kekRing`.
 */
export function encryptSecret(
  plaintext: string,
  aad: string,
  kekRing: KekRing,
  activeVersion: number,
): EncryptedEnvelopeRecord {
  const kek = kekRing.get(activeVersion);
  if (!kek) {
    throw new Error(
      `[stepfield/crypto] Active KEK version ${activeVersion} not found in key ring.`,
    );
  }

  const dek = randomBytes(KEY_BYTES);
  try {
    const dataEnvelope = aesGcmEncrypt(Buffer.from(plaintext, "utf8"), dek, aad);
    const wrappedDekInner = aesGcmEncrypt(dek, kek, `${aad}|dek|v${activeVersion}`);
    const wrappedDek: SerializedWrappedDek = {
      ...wrappedDekInner,
      kekVersion: activeVersion,
    };

    return {
      encryptedPayload: JSON.stringify(dataEnvelope),
      wrappedDek: JSON.stringify(wrappedDek),
      kmsKeyVersion: activeVersion,
    };
  } finally {
    dek.fill(0);
  }
}

/**
 * Decrypts an envelope-encrypted secret after authenticating both the wrapped
 * DEK and ciphertext against the expected tenant/provider AAD.
 */
export function decryptSecret(
  record: EncryptedEnvelopeRecord,
  aad: string,
  kekRing: KekRing,
): string {
  const wrapped = JSON.parse(record.wrappedDek) as SerializedWrappedDek;
  const kekVersion = record.kmsKeyVersion;
  if (wrapped.kekVersion !== kekVersion) {
    throw new Error(
      `[stepfield/crypto] KEK version mismatch (row=${kekVersion}, wrapped=${wrapped.kekVersion}).`,
    );
  }

  const kek = kekRing.get(kekVersion);
  if (!kek) {
    throw new Error(
      `[stepfield/crypto] KEK version ${kekVersion} is unavailable in key ring.`,
    );
  }

  const dek = aesGcmDecrypt(wrapped, kek, `${aad}|dek|v${kekVersion}`);
  try {
    const payload = JSON.parse(record.encryptedPayload) as SerializedCipher;
    return aesGcmDecrypt(payload, dek, aad).toString("utf8");
  } finally {
    dek.fill(0);
  }
}
