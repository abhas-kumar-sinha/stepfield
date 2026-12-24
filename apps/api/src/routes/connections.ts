import { randomUUID } from "node:crypto";
import { recordAuditEvent } from "@stepfield/auth/hooks";
import { getConnector, PROVIDER_CATALOG } from "@stepfield/connectors";
import { CreateConnectionSchema, type ProviderId } from "@stepfield/contracts";
import { isWithinLimit } from "@stepfield/contracts/billing";
import { buildVaultAad, encryptSecret } from "@stepfield/crypto";
import { providerConnections } from "@stepfield/db/schema";
import { and, count, desc, eq } from "@stepfield/db/operators";
import { Hono } from "hono";
import type { ApiEnvVariables, ApiServices } from "../context";
import { syncConnection } from "../jobs/processor";
import { getOrgPlanContext } from "../lib/billing";
import { requireOrgAuth } from "../middleware/auth";

function toSummary(row: typeof providerConnections.$inferSelect) {
  return {
    id: row.id,
    organizationId: row.organizationId,
    provider: row.provider as ProviderId,
    displayName: row.displayName,
    externalAccountId: row.externalAccountId,
    scopes: row.scopes,
    kmsKeyVersion: row.kmsKeyVersion,
    status: row.status as "active" | "revoked" | "error",
    lastSyncedAt: row.lastSyncedAt ? row.lastSyncedAt.toISOString() : null,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export function createConnectionsRouter(api: ApiServices) {
  const router = new Hono<{ Variables: ApiEnvVariables }>();

  router.get("/catalog", requireOrgAuth(api, { connection: ["read"] }), (c) => {
    return c.json({ items: PROVIDER_CATALOG });
  });

  router.get("/", requireOrgAuth(api, { connection: ["read"] }), async (c) => {
    const actor = c.get("actor");
    const rows = await api.db
      .select()
      .from(providerConnections)
      .where(eq(providerConnections.organizationId, actor.organizationId))
      .orderBy(desc(providerConnections.createdAt));

    return c.json({ items: rows.map(toSummary) });
  });

  router.post("/", requireOrgAuth(api, { connection: ["create"] }), async (c) => {
    const actor = c.get("actor");
    const requestId = c.get("requestId");

    if (!api.kekRing) {
      return c.json(
        {
          error: {
            code: "vault_unconfigured",
            message: "Server encryption key (STEPFIELD_KEK_BASE64) is not configured.",
            requestId,
          },
        },
        503,
      );
    }

    const body = await c.req.json().catch(() => null);
    const parsed = CreateConnectionSchema.safeParse(body);
    if (!parsed.success) {
      return c.json(
        {
          error: {
            code: "validation_error",
            message: parsed.error.issues[0]?.message ?? "Invalid connection payload.",
            requestId,
          },
        },
        400,
      );
    }

    const planCtx = await getOrgPlanContext(api.db, actor.organizationId);
    const [connCountRow] = await api.db
      .select({ v: count() })
      .from(providerConnections)
      .where(eq(providerConnections.organizationId, actor.organizationId));
    const currentConnCount = Number(connCountRow?.v ?? 0);

    if (!isWithinLimit(currentConnCount, planCtx.entitlements.maxConnectionsPerOrg)) {
      return c.json(
        {
          error: {
            code: "plan_limit_reached",
            message: `Your ${planCtx.entitlements.name} plan includes up to ${planCtx.entitlements.maxConnectionsPerOrg} connected providers. Upgrade to connect more.`,
            requestId,
            plan: planCtx.plan,
            used: currentConnCount,
            limit: planCtx.entitlements.maxConnectionsPerOrg,
          },
        },
        403,
      );
    }

    const { provider, displayName, credentials, scopes } = parsed.data;
    let externalAccountId = parsed.data.externalAccountId ?? null;
    const connector = getConnector(provider);

    // Live credential verification before storing in the encrypted vault
    if (connector) {
      const verify = await connector.verify(credentials);
      if (!verify.ok) {
        return c.json(
          {
            error: {
              code: "provider_auth_failed",
              message: verify.message ?? `Could not verify ${provider} credentials.`,
              requestId,
            },
          },
          400,
        );
      }
      externalAccountId = externalAccountId ?? verify.externalAccountId ?? null;
    }

    const aad = buildVaultAad({
      organizationId: actor.organizationId,
      provider,
      externalAccountId,
    });
    const envelope = encryptSecret(
      JSON.stringify(credentials),
      aad,
      api.kekRing,
      api.kekVersion,
    );

    const id = randomUUID();
    const [created] = await api.db
      .insert(providerConnections)
      .values({
        id,
        organizationId: actor.organizationId,
        provider,
        displayName,
        externalAccountId,
        scopes,
        encryptedPayload: envelope.encryptedPayload,
        wrappedDek: envelope.wrappedDek,
        kmsKeyVersion: envelope.kmsKeyVersion,
        status: "active",
        createdByUserId: actor.userId,
      })
      .returning();

    if (!created) {
      return c.json(
        { error: { code: "insert_failed", message: "Could not save connection.", requestId } },
        500,
      );
    }

    await recordAuditEvent(api.db, {
      organizationId: actor.organizationId,
      actorUserId: actor.userId,
      actorType: actor.actorType,
      actorId: actor.actorId,
      action: "connection.created",
      resourceType: "provider_connection",
      resourceId: created.id,
      requestId,
      metadata: { provider, displayName, externalAccountId },
    });

    // Kick off initial sync asynchronously (never blocks HTTP response)
    if (connector) {
      void syncConnection(api, actor.organizationId, created.id);
    }

    return c.json(toSummary(created), 201);
  });

  router.post("/:id/sync", requireOrgAuth(api, { connection: ["update"] }), async (c) => {
    const actor = c.get("actor");
    const requestId = c.get("requestId");
    const id = c.req.param("id");

    const [exists] = await api.db
      .select({ id: providerConnections.id })
      .from(providerConnections)
      .where(
        and(
          eq(providerConnections.id, id),
          eq(providerConnections.organizationId, actor.organizationId),
        ),
      )
      .limit(1);

    if (!exists) {
      return c.json(
        { error: { code: "not_found", message: "Connection not found.", requestId } },
        404,
      );
    }

    const result = await syncConnection(api, actor.organizationId, id);
    await recordAuditEvent(api.db, {
      organizationId: actor.organizationId,
      actorUserId: actor.userId,
      actorType: actor.actorType,
      actorId: actor.actorId,
      action: "connection.synced",
      resourceType: "provider_connection",
      resourceId: id,
      requestId,
      metadata: result as unknown as Record<string, unknown>,
    });

    return c.json(result);
  });

  router.delete("/:id", requireOrgAuth(api, { connection: ["delete"] }), async (c) => {
    const actor = c.get("actor");
    const requestId = c.get("requestId");
    const id = c.req.param("id");

    const [deleted] = await api.db
      .delete(providerConnections)
      .where(
        and(
          eq(providerConnections.id, id),
          eq(providerConnections.organizationId, actor.organizationId),
        ),
      )
      .returning({ id: providerConnections.id, provider: providerConnections.provider });

    if (!deleted) {
      return c.json(
        { error: { code: "not_found", message: "Connection not found.", requestId } },
        404,
      );
    }

    await recordAuditEvent(api.db, {
      organizationId: actor.organizationId,
      actorUserId: actor.userId,
      actorType: actor.actorType,
      actorId: actor.actorId,
      action: "connection.deleted",
      resourceType: "provider_connection",
      resourceId: deleted.id,
      requestId,
      metadata: { provider: deleted.provider },
    });

    return c.json({ ok: true, id: deleted.id });
  });

  return router;
}
