import {
  createMcpProtectedRequestHandler,
  requireMcpAuth,
} from "@better-auth/mcp";
import type { Redis } from "ioredis";
import { hasAllScopes, STEPFIELD_AUTH_ISSUER, STEPFIELD_MCP_RESOURCE } from "./mcp";
import { getOrgRevocationEpoch, getUserRevocationEpoch } from "./redis";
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
 * revocation-epoch check (so member removal or agent revocation invalidates
 * in-flight `at+jwt` tokens immediately rather than waiting for TTL expiry).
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

      if (typeof claims.sub === "string") {
        const userEpoch = await getUserRevocationEpoch(redis, claims.sub);
        if (userEpoch > 0 && issuedAt < userEpoch) {
          return new Response(
            JSON.stringify({ error: "token_revoked", message: "User access revoked." }),
            { status: 401, headers: { "Content-Type": "application/json" } },
          );
        }
      }

      if (typeof claims.org_id === "string") {
        const orgEpoch = await getOrgRevocationEpoch(redis, claims.org_id);
        if (orgEpoch > 0 && issuedAt < orgEpoch) {
          return new Response(
            JSON.stringify({
              error: "token_revoked",
              message: "Organization access or agent grant revoked.",
            }),
            { status: 401, headers: { "Content-Type": "application/json" } },
          );
        }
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
