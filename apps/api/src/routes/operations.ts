import { recordAuditEvent } from "@stepfield/auth/hooks";
import { getConnector } from "@stepfield/connectors";
import {
  UpdateIncidentSchema,
  type LogEntry,
  type ProviderId,
} from "@stepfield/contracts";
import { redactSecrets } from "@stepfield/crypto";
import {
  approvalRequests,
  deployments,
  incidents,
  projects,
  providerConnections,
  services,
  spendSnapshots,
} from "@stepfield/db/schema";
import { and, count, desc, eq, gte, ne } from "@stepfield/db/operators";
import { Hono } from "hono";
import type { ApiEnvVariables, ApiServices } from "../context";
import { makeStreamEvent } from "../events";
import { loadDecryptedCredentials } from "../jobs/processor";
import { requireOrgAuth } from "../middleware/auth";

export function createOperationsRouter(api: ApiServices) {
  const router = new Hono<{ Variables: ApiEnvVariables }>();

  router.get("/overview", requireOrgAuth(api, { project: ["read"] }), async (c) => {
    const actor = c.get("actor");
    const orgId = actor.organizationId;
    const since24h = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const [
      projectCount,
      connCount,
      svcCount,
      openIncCount,
      pendingAppCount,
      dep24hCount,
      recentDepRows,
      openIncRows,
    ] = await Promise.all([
      api.db.select({ v: count() }).from(projects).where(eq(projects.organizationId, orgId)),
      api.db.select({ v: count() }).from(providerConnections).where(eq(providerConnections.organizationId, orgId)),
      api.db.select({ v: count() }).from(services).where(eq(services.organizationId, orgId)),
      api.db
        .select({ v: count() })
        .from(incidents)
        .where(and(eq(incidents.organizationId, orgId), ne(incidents.status, "resolved"))),
      api.db
        .select({ v: count() })
        .from(approvalRequests)
        .where(and(eq(approvalRequests.organizationId, orgId), eq(approvalRequests.status, "pending"))),
      api.db
        .select({ v: count() })
        .from(deployments)
        .where(and(eq(deployments.organizationId, orgId), gte(deployments.startedAt, since24h))),
      api.db
        .select()
        .from(deployments)
        .where(eq(deployments.organizationId, orgId))
        .orderBy(desc(deployments.startedAt))
        .limit(10),
      api.db
        .select()
        .from(incidents)
        .where(and(eq(incidents.organizationId, orgId), ne(incidents.status, "resolved")))
        .orderBy(desc(incidents.detectedAt))
        .limit(8),
    ]);

    return c.json({
      organizationId: orgId,
      counts: {
        projects: Number(projectCount[0]?.v ?? 0),
        connections: Number(connCount[0]?.v ?? 0),
        services: Number(svcCount[0]?.v ?? 0),
        openIncidents: Number(openIncCount[0]?.v ?? 0),
        pendingApprovals: Number(pendingAppCount[0]?.v ?? 0),
        deployments24h: Number(dep24hCount[0]?.v ?? 0),
      },
      recentDeployments: recentDepRows.map((d) => ({
        ...d,
        provider: d.provider as ProviderId,
        startedAt: d.startedAt.toISOString(),
        finishedAt: d.finishedAt ? d.finishedAt.toISOString() : null,
      })),
      openIncidents: openIncRows.map((i) => ({
        ...i,
        detectedAt: i.detectedAt.toISOString(),
        resolvedAt: i.resolvedAt ? i.resolvedAt.toISOString() : null,
      })),
      pendingApprovalsCount: Number(pendingAppCount[0]?.v ?? 0),
    });
  });

  router.get("/services", requireOrgAuth(api, { project: ["read"] }), async (c) => {
    const actor = c.get("actor");
    const rows = await api.db
      .select()
      .from(services)
      .where(eq(services.organizationId, actor.organizationId))
      .orderBy(desc(services.lastSeenAt));

    return c.json({
      items: rows.map((s) => ({
        ...s,
        lastSeenAt: s.lastSeenAt.toISOString(),
        createdAt: s.createdAt.toISOString(),
        updatedAt: s.updatedAt.toISOString(),
      })),
    });
  });

  router.get("/topology", requireOrgAuth(api, { project: ["read"] }), async (c) => {
    const actor = c.get("actor");
    const [svcRows, depRows] = await Promise.all([
      api.db.select().from(services).where(eq(services.organizationId, actor.organizationId)),
      api.db
        .select()
        .from(deployments)
        .where(eq(deployments.organizationId, actor.organizationId))
        .orderBy(desc(deployments.startedAt))
        .limit(100),
    ]);

    const latestBySvc = new Map<string, string>();
    for (const d of depRows) {
      if (d.serviceId && d.commitSha && !latestBySvc.has(d.serviceId)) {
        latestBySvc.set(d.serviceId, d.commitSha.slice(0, 7));
      }
    }

    const repoByName = new Map<string, string>();
    for (const s of svcRows) {
      if (s.kind === "repo") repoByName.set(s.externalId, s.id);
    }

    const nodes = svcRows.map((s) => ({
      id: s.id,
      label: s.name,
      provider: s.provider as ProviderId,
      kind: s.kind,
      status: s.status,
      url: s.url,
      region: s.region,
      latestCommitSha: latestBySvc.get(s.id) ?? null,
    }));

    const edges: Array<{ id: string; source: string; target: string; label?: string }> = [];
    for (const s of svcRows) {
      const repoRef = typeof s.metadata.repo === "string" ? s.metadata.repo : null;
      if (repoRef && repoByName.has(repoRef)) {
        const repoId = repoByName.get(repoRef)!;
        edges.push({
          id: `${repoId}->${s.id}`,
          source: repoId,
          target: s.id,
          label: "deploys",
        });
      }
    }

    return c.json({ nodes, edges, generatedAt: new Date().toISOString() });
  });

  router.get("/deployments", requireOrgAuth(api, { deployment: ["read"] }), async (c) => {
    const actor = c.get("actor");
    const limit = Math.min(Number(c.req.query("limit") ?? 50), 200);
    const rows = await api.db
      .select()
      .from(deployments)
      .where(eq(deployments.organizationId, actor.organizationId))
      .orderBy(desc(deployments.startedAt))
      .limit(Number.isFinite(limit) && limit > 0 ? limit : 50);

    return c.json({
      items: rows.map((d) => ({
        ...d,
        startedAt: d.startedAt.toISOString(),
        finishedAt: d.finishedAt ? d.finishedAt.toISOString() : null,
      })),
    });
  });

  router.get("/incidents", requireOrgAuth(api, { project: ["read"] }), async (c) => {
    const actor = c.get("actor");
    const rows = await api.db
      .select()
      .from(incidents)
      .where(eq(incidents.organizationId, actor.organizationId))
      .orderBy(desc(incidents.detectedAt))
      .limit(100);

    return c.json({
      items: rows.map((i) => ({
        ...i,
        detectedAt: i.detectedAt.toISOString(),
        resolvedAt: i.resolvedAt ? i.resolvedAt.toISOString() : null,
      })),
    });
  });

  router.patch("/incidents/:id", requireOrgAuth(api, { project: ["update"] }), async (c) => {
    const actor = c.get("actor");
    const requestId = c.get("requestId");
    const id = c.req.param("id");
    const body = await c.req.json().catch(() => null);
    const parsed = UpdateIncidentSchema.safeParse(body);
    if (!parsed.success) {
      return c.json(
        { error: { code: "validation_error", message: "Invalid incident update.", requestId } },
        400,
      );
    }

    const [updated] = await api.db
      .update(incidents)
      .set({
        status: parsed.data.status,
        ...(parsed.data.summary ? { summary: parsed.data.summary } : {}),
        ...(parsed.data.rootCauseCommitSha !== undefined
          ? { rootCauseCommitSha: parsed.data.rootCauseCommitSha }
          : {}),
        resolvedAt: parsed.data.status === "resolved" ? new Date() : null,
        updatedAt: new Date(),
      })
      .where(and(eq(incidents.id, id), eq(incidents.organizationId, actor.organizationId)))
      .returning();

    if (!updated) {
      return c.json(
        { error: { code: "not_found", message: "Incident not found.", requestId } },
        404,
      );
    }

    await recordAuditEvent(api.db, {
      organizationId: actor.organizationId,
      actorUserId: actor.userId,
      actorType: actor.actorType,
      actorId: actor.actorId,
      action: "incident.updated",
      resourceType: "incident",
      resourceId: updated.id,
      requestId,
      metadata: { status: updated.status },
    });

    api.events.publish(
      makeStreamEvent(actor.organizationId, "incident.updated", {
        incidentId: updated.id,
        status: updated.status,
      }),
    );

    return c.json({
      ...updated,
      detectedAt: updated.detectedAt.toISOString(),
      resolvedAt: updated.resolvedAt ? updated.resolvedAt.toISOString() : null,
    });
  });

  router.get("/spend", requireOrgAuth(api, { spend: ["read"] }), async (c) => {
    const actor = c.get("actor");
    const rows = await api.db
      .select()
      .from(spendSnapshots)
      .where(eq(spendSnapshots.organizationId, actor.organizationId))
      .orderBy(desc(spendSnapshots.periodStart))
      .limit(120);

    return c.json({
      items: rows.map((r) => ({
        ...r,
        periodStart: r.periodStart.toISOString(),
        periodEnd: r.periodEnd.toISOString(),
        recordedAt: r.recordedAt.toISOString(),
      })),
    });
  });

  router.get("/logs", requireOrgAuth(api, { deployment: ["read"] }), async (c) => {
    const actor = c.get("actor");
    const deploymentId = c.req.query("deploymentId");
    const limit = Math.min(Number(c.req.query("limit") ?? 60), 200);

    const conns = await api.db
      .select()
      .from(providerConnections)
      .where(
        and(
          eq(providerConnections.organizationId, actor.organizationId),
          eq(providerConnections.status, "active"),
        ),
      );

    const entries: LogEntry[] = [];
    for (const conn of conns) {
      const connector = getConnector(conn.provider as ProviderId);
      if (!connector) continue;
      try {
        const creds = loadDecryptedCredentials(api, conn);
        const batch = await connector.tailLogs(creds, { deploymentId, limit });
        for (const item of batch) {
          entries.push({
            id: item.id,
            timestamp: item.timestamp,
            level: item.level,
            provider: conn.provider,
            serviceName: item.serviceName,
            deploymentId: item.deploymentId,
            message: redactSecrets(item.message),
          });
        }
      } catch {
        // Skip unreadable connector gracefully without exposing raw errors
      }
    }

    entries.sort((a, b) => (a.timestamp < b.timestamp ? 1 : -1));
    return c.json({ items: entries.slice(0, limit) });
  });

  return router;
}
