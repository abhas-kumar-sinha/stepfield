import {
  index,
  jsonb,
  pgSchema,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const auditSchema = pgSchema("audit");

/**
 * Append-only audit trail for auth, organization, API key, MCP consent,
 * and human-approved production mutation events.
 *
 * Application roles should treat this table as insert/select only.
 */
export const auditEvents = auditSchema.table(
  "audit_events",
  {
    id: text("id").primaryKey(),
    organizationId: text("organization_id"),
    actorUserId: text("actor_user_id"),
    actorType: text("actor_type").notNull(), // "user" | "agent" | "api_key" | "system"
    actorId: text("actor_id"),
    action: text("action").notNull(),
    resourceType: text("resource_type").notNull(),
    resourceId: text("resource_id"),
    requestId: text("request_id"),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().notNull().default({}),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("audit_events_org_created_idx").on(table.organizationId, table.createdAt),
    index("audit_events_actor_user_idx").on(table.actorUserId, table.createdAt),
    index("audit_events_action_created_idx").on(table.action, table.createdAt),
  ],
);

export type AuditEventRow = typeof auditEvents.$inferSelect;
export type NewAuditEventRow = typeof auditEvents.$inferInsert;
