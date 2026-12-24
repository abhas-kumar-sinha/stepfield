CREATE TABLE "organization_subscriptions" (
	"organization_id" text PRIMARY KEY NOT NULL,
	"owner_user_id" text,
	"plan" text DEFAULT 'starter' NOT NULL,
	"status" text DEFAULT 'active' NOT NULL,
	"stripe_customer_id" text,
	"stripe_subscription_id" text,
	"current_period_end" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "projects" ADD COLUMN "description" text;--> statement-breakpoint
ALTER TABLE "projects" ADD COLUMN "repo_full_name" text;--> statement-breakpoint
ALTER TABLE "projects" ADD COLUMN "default_branch" text;--> statement-breakpoint
ALTER TABLE "projects" ADD COLUMN "status" text DEFAULT 'active' NOT NULL;--> statement-breakpoint
CREATE INDEX "org_subscriptions_owner_idx" ON "organization_subscriptions" USING btree ("owner_user_id");--> statement-breakpoint
CREATE INDEX "org_subscriptions_plan_idx" ON "organization_subscriptions" USING btree ("plan");--> statement-breakpoint
CREATE INDEX "services_project_idx" ON "services" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "deployments_project_started_idx" ON "deployments" USING btree ("project_id","started_at");--> statement-breakpoint
CREATE INDEX "incidents_project_detected_idx" ON "incidents" USING btree ("project_id","detected_at");
