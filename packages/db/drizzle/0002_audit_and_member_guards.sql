-- Prevent duplicate memberships for the same (organization_id, user_id) pair
CREATE UNIQUE INDEX IF NOT EXISTS "member_organizationId_userId_uidx"
  ON "auth"."member" USING btree ("organization_id", "user_id");
--> statement-breakpoint
-- Enforce append-only semantics on audit.audit_events at the database layer
CREATE OR REPLACE FUNCTION "audit"."prevent_audit_events_mutation"()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'audit.audit_events is append-only (% is not permitted)', TG_OP;
END;
$$;
--> statement-breakpoint
DROP TRIGGER IF EXISTS "audit_events_no_update_delete" ON "audit"."audit_events";
--> statement-breakpoint
CREATE TRIGGER "audit_events_no_update_delete"
  BEFORE UPDATE OR DELETE ON "audit"."audit_events"
  FOR EACH ROW
  EXECUTE FUNCTION "audit"."prevent_audit_events_mutation"();
--> statement-breakpoint
DROP TRIGGER IF EXISTS "audit_events_no_truncate" ON "audit"."audit_events";
--> statement-breakpoint
CREATE TRIGGER "audit_events_no_truncate"
  BEFORE TRUNCATE ON "audit"."audit_events"
  FOR EACH STATEMENT
  EXECUTE FUNCTION "audit"."prevent_audit_events_mutation"();
