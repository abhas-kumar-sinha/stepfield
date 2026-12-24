import { randomUUID } from "node:crypto";
import { recordAuditEvent } from "@stepfield/auth/hooks";
import {
  CreateApprovalRequestSchema,
  DecideApprovalSchema,
  UpdateAgentPolicySchema,
} from "@stepfield/contracts";
import { agentPolicies, approvalRequests } from "@stepfield/db/schema";
import { and, desc, eq } from "@stepfield/db/operators";
import { Hono } from "hono";
import type { ApiEnvVariables, ApiServices } from "../context";
import { makeStreamEvent } from "../events";
import { executeApprovedAction } from "../jobs/processor";
import { requireOrgAuth } from "../middleware/auth";

export function createGovernanceRouter(api: ApiServices) {
  const router = new Hono<{ Variables: ApiEnvVariables }>();

  router.get("/policies", requireOrgAuth(api, { policy: ["read"] }), async (c) => {
    const actor = c.get("actor");
    const rows = await api.db
      .select()
      .from(agentPolicies)
      .where(eq(agentPolicies.organizationId, actor.organizationId))
      .orderBy(desc(agentPolicies.isDefault), desc(agentPolicies.createdAt));

    return c.json({
      items: rows.map((p) => ({
        ...p,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      })),
    });
  });

  router.patch("/policies/:id", requireOrgAuth(api, { policy: ["update"] }), async (c) => {
    const actor = c.get("actor");
    const requestId = c.get("requestId");
    const id = c.req.param("id");
    const body = await c.req.json().catch(() => null);
    const parsed = UpdateAgentPolicySchema.safeParse(body);
    if (!parsed.success) {
      return c.json(
        { error: { code: "validation_error", message: "Invalid policy payload.", requestId } },
        400,
      );
    }

    const [updated] = await api.db
      .update(agentPolicies)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(
        and(eq(agentPolicies.id, id), eq(agentPolicies.organizationId, actor.organizationId)),
      )
      .returning();

    if (!updated) {
      return c.json(
        { error: { code: "not_found", message: "Policy not found.", requestId } },
        404,
      );
    }

    await recordAuditEvent(api.db, {
      organizationId: actor.organizationId,
      actorUserId: actor.userId,
      actorType: actor.actorType,
      actorId: actor.actorId,
      action: "policy.updated",
      resourceType: "agent_policy",
      resourceId: updated.id,
      requestId,
      metadata: parsed.data as Record<string, unknown>,
    });

    return c.json({
      ...updated,
      createdAt: updated.createdAt.toISOString(),
      updatedAt: updated.updatedAt.toISOString(),
    });
  });

  router.get("/approvals", requireOrgAuth(api, { approval: ["read"] }), async (c) => {
    const actor = c.get("actor");
    const statusFilter = c.req.query("status");
    const projectId = c.req.query("projectId")?.trim() || null;
    const conditions = [eq(approvalRequests.organizationId, actor.organizationId)];
    if (statusFilter) conditions.push(eq(approvalRequests.status, statusFilter));
    if (projectId) conditions.push(eq(approvalRequests.projectId, projectId));
    const rows = await api.db
      .select()
      .from(approvalRequests)
      .where(and(...conditions))
      .orderBy(desc(approvalRequests.createdAt))
      .limit(100);

    return c.json({
      items: rows.map((r) => ({
        ...r,
        decidedAt: r.decidedAt ? r.decidedAt.toISOString() : null,
        expiresAt: r.expiresAt.toISOString(),
        createdAt: r.createdAt.toISOString(),
      })),
    });
  });

  router.post("/approvals", requireOrgAuth(api, { approval: ["propose"] }), async (c) => {
    const actor = c.get("actor");
    const requestId = c.get("requestId");
    const body = await c.req.json().catch(() => null);
    const parsed = CreateApprovalRequestSchema.safeParse(body);
    if (!parsed.success) {
      return c.json(
        { error: { code: "validation_error", message: "Invalid approval payload.", requestId } },
        400,
      );
    }

    const id = randomUUID();
    const expiresAt = new Date(Date.now() + parsed.data.expiresInMinutes * 60_000);
    const [created] = await api.db
      .insert(approvalRequests)
      .values({
        id,
        organizationId: actor.organizationId,
        projectId: parsed.data.projectId ?? null,
        requestedByActorType: actor.actorType,
        requestedByActorId: actor.actorId,
        action: parsed.data.action,
        targetSummary: parsed.data.targetSummary,
        payload: parsed.data.payload,
        status: "pending",
        expiresAt,
      })
      .returning();

    if (!created) {
      return c.json(
        { error: { code: "insert_failed", message: "Could not queue approval.", requestId } },
        500,
      );
    }

    await recordAuditEvent(api.db, {
      organizationId: actor.organizationId,
      actorUserId: actor.userId,
      actorType: actor.actorType,
      actorId: actor.actorId,
      action: "approval.proposed",
      resourceType: "approval_request",
      resourceId: created.id,
      requestId,
      metadata: { action: created.action, targetSummary: created.targetSummary },
    });

    api.events.publish(
      makeStreamEvent(actor.organizationId, "approval.created", {
        approvalId: created.id,
        action: created.action,
        targetSummary: created.targetSummary,
      }),
    );

    return c.json(
      {
        ...created,
        decidedAt: created.decidedAt ? created.decidedAt.toISOString() : null,
        expiresAt: created.expiresAt.toISOString(),
        createdAt: created.createdAt.toISOString(),
      },
      201,
    );
  });

  router.post(
    "/approvals/:id/decide",
    requireOrgAuth(api, { approval: ["decide"] }),
    async (c) => {
      const actor = c.get("actor");
      const requestId = c.get("requestId");
      const id = c.req.param("id");

      if (!actor.userId) {
        return c.json(
          {
            error: {
              code: "human_required",
              message: "Only a signed-in human approver can approve or reject actions.",
              requestId,
            },
          },
          403,
        );
      }

      const body = await c.req.json().catch(() => null);
      const parsed = DecideApprovalSchema.safeParse(body);
      if (!parsed.success) {
        return c.json(
          { error: { code: "validation_error", message: "Invalid decision.", requestId } },
          400,
        );
      }

      const nextStatus = parsed.data.decision === "approve" ? "approved" : "rejected";

      // Atomic compare-and-swap ensures double-clicks never execute twice.
      const [decided] = await api.db
        .update(approvalRequests)
        .set({
          status: nextStatus,
          decidedByUserId: actor.userId,
          decisionReason: parsed.data.reason ?? null,
          decidedAt: new Date(),
        })
        .where(
          and(
            eq(approvalRequests.id, id),
            eq(approvalRequests.organizationId, actor.organizationId),
            eq(approvalRequests.status, "pending"),
          ),
        )
        .returning();

      if (!decided) {
        return c.json(
          {
            error: {
              code: "conflict",
              message: "Approval request was not found or has already been decided.",
              requestId,
            },
          },
          409,
        );
      }

      await recordAuditEvent(api.db, {
        organizationId: actor.organizationId,
        actorUserId: actor.userId,
        actorType: "user",
        actorId: actor.userId,
        action: `approval.${nextStatus}`,
        resourceType: "approval_request",
        resourceId: decided.id,
        requestId,
        metadata: { reason: decided.decisionReason },
      });

      let execution: { ok: boolean; summary: string } | null = null;
      if (nextStatus === "approved") {
        execution = await executeApprovedAction(api, decided.id, actor.userId);
      }

      api.events.publish(
        makeStreamEvent(actor.organizationId, "approval.decided", {
          approvalId: decided.id,
          status: execution?.ok ? "executed" : nextStatus,
        }),
      );

      return c.json({
        approval: {
          ...decided,
          status: execution?.ok ? "executed" : decided.status,
          decidedAt: decided.decidedAt ? decided.decidedAt.toISOString() : null,
          expiresAt: decided.expiresAt.toISOString(),
          createdAt: decided.createdAt.toISOString(),
        },
        execution,
      });
    },
  );

  return router;
}
