import {
  index,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

/**
 * Per-organization billing plan & subscription record.
 * Kept in `public` rather than mutating Better Auth's managed `auth.organization` schema.
 * Organizations without an explicit row default to the `starter` tier (1 org, 2 projects).
 */
export const organizationSubscriptions = pgTable(
  "organization_subscriptions",
  {
    organizationId: text("organization_id").primaryKey(),
    ownerUserId: text("owner_user_id"),
    plan: text("plan").notNull().default("starter"), // "starter" | "pro" | "team"
    status: text("status").notNull().default("active"), // "active" | "trialing" | "past_due" | "canceled"
    stripeCustomerId: text("stripe_customer_id"),
    stripeSubscriptionId: text("stripe_subscription_id"),
    currentPeriodEnd: timestamp("current_period_end", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("org_subscriptions_owner_idx").on(table.ownerUserId),
    index("org_subscriptions_plan_idx").on(table.plan),
  ],
);

export type OrganizationSubscriptionRow = typeof organizationSubscriptions.$inferSelect;
