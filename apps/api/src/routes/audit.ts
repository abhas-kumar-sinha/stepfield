import { auditEvents } from "@stepfield/db/schema";
import { desc, eq } from "@stepfield/db/operators";
import { Hono } from "hono";
import type { ApiEnvVariables, ApiServices } from "../context";
import { requireOrgAuth } from "../middleware/auth";

export function createAuditRouter(api: ApiServices) {
  const router = new Hono<{ Variables: ApiEnvVariables }>();

  router.get("/", requireOrgAuth(api, { auditLog: ["read"] }), async (c) => {
    const actor = c.get("actor");
    const limit = Math.min(Number(c.req.query("limit") ?? 100), 250);
    const rows = await api.db
      .select({
        id: auditEvents.id,
        organizationId: auditEvents.organizationId,
        actorUserId: auditEvents.actorUserId,
        actorType: auditEvents.actorType,
        actorId: auditEvents.actorId,
        action: auditEvents.action,
        resourceType: auditEvents.resourceType,
        resourceId: auditEvents.resourceId,
        requestId: auditEvents.requestId,
        metadata: auditEvents.metadata,
        createdAt: auditEvents.createdAt,
      })
      .from(auditEvents)
      .where(eq(auditEvents.organizationId, actor.organizationId))
      .orderBy(desc(auditEvents.createdAt))
      .limit(Number.isFinite(limit) && limit > 0 ? limit : 100);

    return c.json({
      items: rows.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
      })),
    });
  });

  return router;
}
