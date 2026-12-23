import { randomUUID } from "node:crypto";
import { recordAuditEvent } from "@stepfield/auth/hooks";
import { CreateProjectSchema, UpdateProjectSchema } from "@stepfield/contracts";
import { projects } from "@stepfield/db/schema";
import { and, desc, eq } from "@stepfield/db/operators";
import { Hono } from "hono";
import type { ApiEnvVariables, ApiServices } from "../context";
import { requireOrgAuth } from "../middleware/auth";

export function createProjectsRouter(api: ApiServices) {
  const router = new Hono<{ Variables: ApiEnvVariables }>();

  router.get("/", requireOrgAuth(api, { project: ["read"] }), async (c) => {
    const actor = c.get("actor");
    const rows = await api.db
      .select()
      .from(projects)
      .where(eq(projects.organizationId, actor.organizationId))
      .orderBy(desc(projects.createdAt));

    return c.json({
      items: rows.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
        updatedAt: r.updatedAt.toISOString(),
      })),
    });
  });

  router.post("/", requireOrgAuth(api, { project: ["create"] }), async (c) => {
    const actor = c.get("actor");
    const requestId = c.get("requestId");
    const body = await c.req.json().catch(() => null);
    const parsed = CreateProjectSchema.safeParse(body);
    if (!parsed.success) {
      return c.json(
        {
          error: {
            code: "validation_error",
            message: parsed.error.issues[0]?.message ?? "Invalid project payload.",
            requestId,
          },
        },
        400,
      );
    }

    const id = randomUUID();
    const [created] = await api.db
      .insert(projects)
      .values({
        id,
        organizationId: actor.organizationId,
        name: parsed.data.name,
        slug: parsed.data.slug,
        environment: parsed.data.environment,
      })
      .returning();

    if (!created) {
      return c.json(
        { error: { code: "insert_failed", message: "Could not create project.", requestId } },
        500,
      );
    }

    await recordAuditEvent(api.db, {
      organizationId: actor.organizationId,
      actorUserId: actor.userId,
      actorType: actor.actorType,
      actorId: actor.actorId,
      action: "project.created",
      resourceType: "project",
      resourceId: created.id,
      requestId,
      metadata: { slug: created.slug, environment: created.environment },
    });

    return c.json(
      {
        ...created,
        createdAt: created.createdAt.toISOString(),
        updatedAt: created.updatedAt.toISOString(),
      },
      201,
    );
  });

  router.patch("/:id", requireOrgAuth(api, { project: ["update"] }), async (c) => {
    const actor = c.get("actor");
    const requestId = c.get("requestId");
    const id = c.req.param("id");
    const body = await c.req.json().catch(() => null);
    const parsed = UpdateProjectSchema.safeParse(body);
    if (!parsed.success) {
      return c.json(
        { error: { code: "validation_error", message: "Invalid update payload.", requestId } },
        400,
      );
    }

    const [updated] = await api.db
      .update(projects)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(and(eq(projects.id, id), eq(projects.organizationId, actor.organizationId)))
      .returning();

    if (!updated) {
      return c.json(
        { error: { code: "not_found", message: "Project not found.", requestId } },
        404,
      );
    }

    await recordAuditEvent(api.db, {
      organizationId: actor.organizationId,
      actorUserId: actor.userId,
      actorType: actor.actorType,
      actorId: actor.actorId,
      action: "project.updated",
      resourceType: "project",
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

  router.delete("/:id", requireOrgAuth(api, { project: ["delete"] }), async (c) => {
    const actor = c.get("actor");
    const requestId = c.get("requestId");
    const id = c.req.param("id");

    const [deleted] = await api.db
      .delete(projects)
      .where(and(eq(projects.id, id), eq(projects.organizationId, actor.organizationId)))
      .returning({ id: projects.id, slug: projects.slug });

    if (!deleted) {
      return c.json(
        { error: { code: "not_found", message: "Project not found.", requestId } },
        404,
      );
    }

    await recordAuditEvent(api.db, {
      organizationId: actor.organizationId,
      actorUserId: actor.userId,
      actorType: actor.actorType,
      actorId: actor.actorId,
      action: "project.deleted",
      resourceType: "project",
      resourceId: deleted.id,
      requestId,
      metadata: { slug: deleted.slug },
    });

    return c.json({ ok: true, id: deleted.id });
  });

  return router;
}
