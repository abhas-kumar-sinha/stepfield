import { Hono } from "hono";
import type { ApiEnvVariables, ApiServices } from "../context";
import { getOrgBillingSummary } from "../lib/billing";
import { requireOrgAuth } from "../middleware/auth";

export function createBillingRouter(api: ApiServices) {
  const router = new Hono<{ Variables: ApiEnvVariables }>();

  router.get("/", requireOrgAuth(api, { project: ["read"] }), async (c) => {
    const actor = c.get("actor");
    const summary = await getOrgBillingSummary(api.db, actor.organizationId, actor.userId);
    return c.json(summary);
  });

  return router;
}
