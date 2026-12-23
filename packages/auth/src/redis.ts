import type { SecondaryStorage } from "better-auth";
import { Redis, type RedisOptions } from "ioredis";

export const REDIS_PREFIX = {
  auth: "auth:",
  rateLimit: "rl:",
  revocationOrg: "rev:org:",
  revocationUser: "rev:user:",
  revocationMember: "rev:member:",
  cache: "cache:",
} as const;

export function createStepfieldRedis(
  redisUrl: string,
  options?: RedisOptions,
): Redis {
  return new Redis(redisUrl, {
    maxRetriesPerRequest: 3,
    enableReadyCheck: true,
    lazyConnect: false,
    ...options,
  });
}

/**
 * Better Auth `secondaryStorage` adapter backed by Redis DB 1.
 *
 * Every key is namespaced with `auth:` so Stepfield shares a single Redis instance
 * cleanly. Note: the current VM Redis uses `allkeys-lru`, so PostgreSQL remains the
 * source of truth (API keys enable `fallbackToDatabase: true`, and session/revocation
 * misses fail safe to DB lookup).
 */
const INCR_FIXED_WINDOW_LUA = `
local current = redis.call("INCR", KEYS[1])
if current == 1 then
  redis.call("EXPIRE", KEYS[1], ARGV[1])
end
return current
`;

export function createRedisSecondaryStorage(
  redis: Redis,
  prefix: string = REDIS_PREFIX.auth,
): SecondaryStorage {
  const k = (key: string) => `${prefix}${key}`;

  return {
    async get(key) {
      return await redis.get(k(key));
    },
    async getAndDelete(key) {
      return await redis.getdel(k(key));
    },
    async increment(key, ttl) {
      const ttlSeconds = Math.max(1, Math.ceil(ttl));
      const result = await redis.eval(INCR_FIXED_WINDOW_LUA, 1, k(key), String(ttlSeconds));
      return Number(result);
    },
    async set(key, value, ttl) {
      if (typeof ttl === "number" && ttl > 0) {
        await redis.set(k(key), value, "EX", Math.ceil(ttl));
      } else {
        await redis.set(k(key), value);
      }
    },
    async delete(key) {
      await redis.del(k(key));
    },
  };
}

/**
 * Instant revocation epoch helpers for stateless `at+jwt` MCP tokens.
 *
 * Store a Unix timestamp (seconds) whenever an org removes a member, downgrades
 * a role, or revokes an AI agent grant. Resource servers compare token `iat`
 * against this epoch in O(1) — invalidations take effect immediately rather than
 * waiting for the 5–15 minute JWT expiry.
 */
export async function bumpOrgRevocationEpoch(
  redis: Redis,
  organizationId: string,
  nowEpochSeconds = Math.floor(Date.now() / 1000),
): Promise<number> {
  await redis.set(
    `${REDIS_PREFIX.revocationOrg}${organizationId}`,
    String(nowEpochSeconds),
  );
  return nowEpochSeconds;
}

export async function getOrgRevocationEpoch(
  redis: Redis,
  organizationId: string,
): Promise<number> {
  const raw = await redis.get(`${REDIS_PREFIX.revocationOrg}${organizationId}`);
  const parsed = raw ? Number(raw) : 0;
  return Number.isFinite(parsed) ? parsed : 0;
}

export async function bumpUserRevocationEpoch(
  redis: Redis,
  userId: string,
  nowEpochSeconds = Math.floor(Date.now() / 1000),
): Promise<number> {
  await redis.set(
    `${REDIS_PREFIX.revocationUser}${userId}`,
    String(nowEpochSeconds),
  );
  return nowEpochSeconds;
}

export async function getUserRevocationEpoch(
  redis: Redis,
  userId: string,
): Promise<number> {
  const raw = await redis.get(`${REDIS_PREFIX.revocationUser}${userId}`);
  const parsed = raw ? Number(raw) : 0;
  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * Per-membership revocation epoch so removing or downgrading one member in an
 * organization invalidates ONLY that user's tokens for that org — without
 * disconnecting teammates in the same org or revoking the user's other orgs.
 */
export async function bumpMemberRevocationEpoch(
  redis: Redis,
  organizationId: string,
  userId: string,
  nowEpochSeconds = Math.floor(Date.now() / 1000),
): Promise<number> {
  await redis.set(
    `${REDIS_PREFIX.revocationMember}${organizationId}:${userId}`,
    String(nowEpochSeconds),
  );
  return nowEpochSeconds;
}

export async function getMemberRevocationEpoch(
  redis: Redis,
  organizationId: string,
  userId: string,
): Promise<number> {
  const raw = await redis.get(
    `${REDIS_PREFIX.revocationMember}${organizationId}:${userId}`,
  );
  const parsed = raw ? Number(raw) : 0;
  return Number.isFinite(parsed) ? parsed : 0;
}
