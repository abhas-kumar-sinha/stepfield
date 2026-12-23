const REDACTED = "[REDACTED]";

const SECRET_PATTERNS: readonly RegExp[] = [
  /\bBearer\s+[A-Za-z0-9._\-+/=]{8,}/gi,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b/g,
  /\bgithub_pat_[A-Za-z0-9_]{20,}\b/g,
  /\bre_[A-Za-z0-9_]{16,}\b/g,
  /\bsf_org_[A-Za-z0-9_\-]{12,}\b/g,
  /\bvcp_[A-Za-z0-9]{20,}\b/g,
  /\bsbp_[A-Za-z0-9]{20,}\b/g,
  /\bsk_(?:live|test)_[A-Za-z0-9]{16,}\b/g,
  /\b(?:postgres(?:ql)?|mysql|redis(?:s)?|mongodb(?:\+srv)?):\/\/[^:\s/]+:[^@\s]+@/gi,
  /((?:api[_-]?key|access[_-]?token|refresh[_-]?token|auth[_-]?token|client[_-]?secret|password|secret)\s*[:=]\s*["']?)[^\s"',;}]+/gi,
];

const SENSITIVE_KEY_PATTERN =
  /(?:token|secret|password|authorization|cookie|api[-_]?key|private[-_]?key|wrapped[-_]?dek|encrypted[-_]?payload|credentials?)/i;

/**
 * Scrubs known credential formats and DSN passwords from free-form text (logs,
 * error payloads, and MCP tool output).
 */
export function redactSecrets(input: string): string {
  let out = input;
  for (let i = 0; i < SECRET_PATTERNS.length; i += 1) {
    const pattern = SECRET_PATTERNS[i]!;
    out = out.replace(pattern, (match, prefix?: string) => {
      if (match.toLowerCase().startsWith("bearer ")) return `Bearer ${REDACTED}`;
      if (match.includes("://") && match.includes("@")) {
        const schemeEnd = match.indexOf("://") + 3;
        const atIdx = match.lastIndexOf("@");
        return `${match.slice(0, schemeEnd)}${REDACTED}${match.slice(atIdx)}`;
      }
      if (typeof prefix === "string" && i === SECRET_PATTERNS.length - 1) {
        return `${prefix}${REDACTED}`;
      }
      return REDACTED;
    });
  }
  return out;
}

/**
 * Deeply clones and redacts sensitive fields from structured objects before
 * logging or emitting to AI agents.
 */
export function redactObject<T>(value: T): T {
  if (typeof value === "string") {
    return redactSecrets(value) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => redactObject(item)) as T;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value)) {
      if (SENSITIVE_KEY_PATTERN.test(key)) {
        out[key] = REDACTED;
      } else {
        out[key] = redactObject(val);
      }
    }
    return out as T;
  }
  return value;
}
