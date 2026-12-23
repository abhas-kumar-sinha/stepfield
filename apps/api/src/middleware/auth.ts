import { roles, type StepfieldOrgRole } from "@stepfield/auth/permissions";
import { REDIS_PREFIX } from "@stepfield/auth/redis";
import { verifyStepfieldApiKey } from "@stepfield/auth/verify";
import { member } from "@stepfield/db/schema";
import { and, eq } from "@stepfield/db/operators";
import type { MiddlewareHandler } from "hono";
import type { ApiActor, ApiEnvVariables, ApiServices } from "../context";

type ResourcePermissionMap = Record<string, string[]>;

function hasRolePermission(
  roleName: string,
  required: ResourcePermissionMap,
): boolean {
  const roleKey = roleName as StepfieldOrgRole;
  const roleDef = roles[roleKey];
  if (!roleDef) return false;
  const authorized = roleDef.authorize(required as never);
  return authorized.success === true;
}

const FIXED_WINDOW_LUA = `
local current = redis.call("INCR", KEYS[1])
if current == 1 then
  redis.call("EXPIRE", KEYS[1], ARGV[1])
end
return current
`;

async function enforceRateLimit(
  services: ApiServices,
  key: string,
  maxRequests: number,
  windowSeconds = 60,
): Promise<{ allowed: boolean; remaining: number }> {
  try {
    const count = Number(
      await services.redis.eval(
        FIXED_WINDOW_LUA,
        1,
        `${REDIS_PREFIX.rateLimit}${key}`,
        String(windowSeconds),
      ),
    );
    return {
      allowed: count <= maxRequests,
      remaining: Math.max(0, maxRequests - count),
    };
  } catch {
    // Fail open only if Redis is momentarily unavailable so healthy requests continue.
    return { allowed: true, remaining: maxRequests };
  }
}

export function requireOrgAuth(
  services: ApiServices,
  requiredPermissions?: ResourcePermissionMap,
): MiddlewareHandler<{ Variables: ApiEnvVariables }> {
  return async (c, next) => {
    const requestId = c.get("requestId");
    const apiKeyHeader = c.req.header("x-api-key")?.trim();

    let actor: ApiActor | null = null;

    if (apiKeyHeader) {
      const verification = await verifyStepfieldApiKey(
        services.auth,
        apiKeyHeader,
        requiredPermissions,
      );
      if (!verification.valid || !verification.key?.referenceId) {
        return c.json(
          {
            error: {
              code: verification.error?.code ?? "unauthorized",
              message: "Invalid or unauthorized API key.",
              requestId,
            },
          },
          401,
        );
      }

      actor = {
        organizationId: verification.key.referenceId,
        userId: null,
        actorType: "api_key",
        actorId: verification.key.id,
        role: "operator",
        apiKeyPermissions: (verification.key.permissions as ResourcePermissionMap) ?? undefined,
      };
    } else {
      const session = await services.auth.api.getSession({
        headers: c.req.raw.headers,
      });
      if (!session) {
        return c.json(
          {
            error: {
              code: "unauthorized",
              message: "Authentication required.",
              requestId,
            },
          },
          401,
        );
      }

      const headerOrgId = c.req.header("x-organization-id")?.trim();
      const orgId =
        headerOrgId ||
        (typeof session.session.activeOrganizationId === "string"
          ? session.session.activeOrganizationId
          : "");

      if (!orgId) {
        return c.json(
          {
            error: {
              code: "organization_required",
              message: "Select an active workspace before accessing this endpoint.",
              requestId,
            },
          },
          400,
        );
      }

      const [membership] = await services.db
        .select({ role: member.role })
        .from(member)
        .where(
          and(
            eq(member.organizationId, orgId),
            eq(member.userId, session.user.id),
          ),
        )
        .limit(1);

      if (!membership) {
        return c.json(
          {
            error: {
              code: "forbidden",
              message: "You are not a member of the requested workspace.",
              requestId,
            },
          },
          403,
        );
      }

      if (
        requiredPermissions &&
        !hasRolePermission(membership.role, requiredPermissions)
      ) {
        return c.json(
          {
            error: {
              code: "forbidden",
              message: "Your workspace role does not allow this action.",
              requestId,
            },
          },
          403,
        );
      }

      actor = {
        organizationId: orgId,
        userId: session.user.id,
        actorType: "user",
        actorId: session.user.id,
        role: membership.role,
      };
    }

    const rl = await enforceRateLimit(
      services,
      `api:${actor.organizationId}:${actor.actorId}`,
      services.rateLimitMax,
    );
    c.header("X-RateLimit-Remaining", String(rl.remaining));
    if (!rl.allowed) {
      return c.json(
        {
          error: {
            code: "rate_limited",
            message: "Too many API requests. Retry shortly.",
            requestId,
          },
        },
        429,
      );
    }

    c.set("actor", actor);
    await next();
  };
}
