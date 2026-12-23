import {
  createMcpProtectedRequestHandler,
  requireMcpAuth,
} from "@better-auth/mcp";
import type { Redis } from "ioredis";
import { hasAllScopes, STEPFIELD_AUTH_ISSUER, STEPFIELD_MCP_RESOURCE } from "./mcp";
import {
  getMemberRevocationEpoch,
  getOrgRevocationEpoch,
  getUserRevocationEpoch,
} from "./redis";
import type { StepfieldAuth } from "./server";

export interface McpTokenClaims {
  sub?: string;
  iat?: number;
  aud?: string | string[];
  iss?: string;
  azp?: string;
  scope?: string | string[];
  org_id?: string;
  [key: string]: unknown;
}

export interface RevocationCheckInput {
  issuedAt: number;
  userEpoch: number;
  orgEpoch: number;
  memberEpoch: number;
}

export type RevocationCheckResult =
  | { revoked: false }
  | {
      revoked: true;
      reason: "user" | "org" | "member";
      message: string;
    };

/**
 * Pure revocation evaluator using `<=` so a token minted and revoked within
 * the same Unix second fails closed immediately rather than surviving until
 * TTL expiry.
 */
export function checkMcpTokenRevocation(
  input: RevocationCheckInput,
): RevocationCheckResult {
  const { issuedAt, userEpoch, orgEpoch, memberEpoch } = input;

  if (userEpoch > 0 && issuedAt <= userEpoch) {
    return {
      revoked: true,
      reason: "user",
      message: "User access revoked.",
    };
  }

  if (orgEpoch > 0 && issuedAt <= orgEpoch) {
    return {
      revoked: true,
      reason: "org",
      message: "Organization access or agent grant revoked.",
    };
  }

  if (memberEpoch > 0 && issuedAt <= memberEpoch) {
    return {
      revoked: true,
      reason: "member",
      message: "Organization membership changed or revoked.",
    };
  }

  return { revoked: false };
}

export interface CreateStepfieldMcpGuardOptions {
  auth: StepfieldAuth;
  redis: Redis;
  resource?: string;
  issuer?: string;
  requiredScopes?: readonly string[];
  challengeScopes?: readonly string[];
}

/**
 * Wraps Better Auth's `requireMcpAuth` with Stepfield's instant Redis
 * revocation-epoch check (user, org, and per-membership epochs) so bans,
 * org deletion, member removal, or role changes invalidate in-flight `at+jwt`
 * tokens immediately rather than waiting for TTL expiry.
 */
export function createStepfieldMcpGuard(
  options: CreateStepfieldMcpGuardOptions,
  handler: (request: Request, claims: McpTokenClaims) => Promise<Response> | Response,
) {
  const {
    auth,
    redis,
    resource = STEPFIELD_MCP_RESOURCE,
    issuer = STEPFIELD_AUTH_ISSUER,
    requiredScopes = [],
    challengeScopes,
  } = options;

  return requireMcpAuth(
    auth,
    async (request, rawClaims) => {
      const claims = rawClaims as McpTokenClaims;
      const issuedAt = typeof claims.iat === "number" ? claims.iat : 0;
      const userId = typeof claims.sub === "string" ? claims.sub : undefined;
      const orgId = typeof claims.org_id === "string" ? claims.org_id : undefined;

      const [userEpoch, orgEpoch, memberEpoch] = await Promise.all([
        userId ? getUserRevocationEpoch(redis, userId) : Promise.resolve(0),
        orgId ? getOrgRevocationEpoch(redis, orgId) : Promise.resolve(0),
        orgId && userId
          ? getMemberRevocationEpoch(redis, orgId, userId)
          : Promise.resolve(0),
      ]);

      const revocation = checkMcpTokenRevocation({
        issuedAt,
        userEpoch,
        orgEpoch,
        memberEpoch,
      });

      if (revocation.revoked) {
        return new Response(
          JSON.stringify({
            error: "token_revoked",
            message: revocation.message,
          }),
          { status: 401, headers: { "Content-Type": "application/json" } },
        );
      }

      if (requiredScopes.length > 0 && !hasAllScopes(claims.scope, requiredScopes)) {
        return new Response(
          JSON.stringify({ error: "insufficient_scope" }),
          { status: 403, headers: { "Content-Type": "application/json" } },
        );
      }

      return await handler(request, claims);
    },
    {
      resource,
      issuer,
      requiredScopes: [...requiredScopes],
      challengeScopes: challengeScopes ? [...challengeScopes] : undefined,
    },
  );
}

/**
 * Verifies an organization API key (`x-api-key`) against Stepfield's Better Auth
 * API Key plugin (Redis-cached with automatic Postgres fallback).
 */
export async function verifyStepfieldApiKey(
  auth: StepfieldAuth,
  rawKey: string,
  permissions?: Record<string, string[]>,
) {
  return await auth.api.verifyApiKey({
    body: {
      key: rawKey,
      ...(permissions ? { permissions } : {}),
    },
  });
}

export { createMcpProtectedRequestHandler, requireMcpAuth };
