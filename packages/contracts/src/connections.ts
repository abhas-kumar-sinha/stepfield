import { z } from "zod";

export const PROVIDER_IDS = [
  "vercel",
  "render",
  "railway",
  "fly",
  "netlify",
  "cloudflare_dns",
  "github",
  "supabase",
  "neon",
  "upstash",
  "inngest",
  "trigger_dev",
  "sentry",
  "better_stack",
  "posthog",
  "google_analytics",
  "vercel_analytics",
  "resend",
] as const;

export const ProviderIdSchema = z.enum(PROVIDER_IDS);
export type ProviderId = z.infer<typeof ProviderIdSchema>;

export const ProviderCategorySchema = z.enum([
  "hosting",
  "dns",
  "source",
  "data",
  "jobs",
  "observability",
  "analytics",
  "email",
]);
export type ProviderCategory = z.infer<typeof ProviderCategorySchema>;

export const ConnectionStatusSchema = z.enum(["active", "revoked", "error"]);
export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>;

export const ConnectionSummarySchema = z.object({
  id: z.string(),
  organizationId: z.string(),
  provider: ProviderIdSchema,
  displayName: z.string(),
  externalAccountId: z.string().nullable(),
  scopes: z.array(z.string()),
  kmsKeyVersion: z.number().int(),
  status: ConnectionStatusSchema,
  lastSyncedAt: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type ConnectionSummary = z.infer<typeof ConnectionSummarySchema>;

export const CreateConnectionSchema = z.object({
  provider: ProviderIdSchema,
  displayName: z.string().trim().min(2).max(80),
  externalAccountId: z.string().trim().min(1).max(160).optional(),
  scopes: z.array(z.string().trim().min(1)).default([]),
  /** Plaintext credential bundle (encrypted via envelope vault before DB write). */
  credentials: z.object({
    token: z.string().trim().min(8).max(4096),
    teamId: z.string().trim().min(1).max(120).optional(),
    webhookSecret: z.string().trim().min(8).max(512).optional(),
  }),
});
export type CreateConnectionInput = z.infer<typeof CreateConnectionSchema>;

export const SyncConnectionResultSchema = z.object({
  connectionId: z.string(),
  provider: ProviderIdSchema,
  servicesSynced: z.number().int(),
  deploymentsSynced: z.number().int(),
  status: z.enum(["ok", "partial", "error"]),
  message: z.string().optional(),
});
export type SyncConnectionResult = z.infer<typeof SyncConnectionResultSchema>;
