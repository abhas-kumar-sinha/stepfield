import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("production"),
  HOST: z.string().default("127.0.0.1"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4200),

  DATABASE_URL: z.string().min(1),
  REDIS_URL: z.string().min(1),

  BETTER_AUTH_SECRET: z.string().min(32),
  BETTER_AUTH_URL: z.string().url().default("https://auth.stepfield.dev"),
  STEPFIELD_CONSOLE_URL: z.string().url().default("https://console.stepfield.dev"),
  STEPFIELD_API_URL: z.string().url().default("https://api.stepfield.dev"),
  STEPFIELD_COOKIE_DOMAIN: z.string().optional(),
  STEPFIELD_PASSKEY_RP_ID: z.string().optional(),
  STEPFIELD_MCP_RESOURCE: z.string().url().default("https://api.stepfield.dev/mcp"),

  STEPFIELD_ADMIN_USER_IDS: z.string().default(""),
  STEPFIELD_ENABLE_DCR_FALLBACK: z
    .string()
    .optional()
    .transform((v) => v === "true"),

  GITHUB_CLIENT_ID: z.string().optional(),
  GITHUB_CLIENT_SECRET: z.string().optional(),
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
});

export type ApiEnv = z.infer<typeof envSchema>;

export function loadEnv(): ApiEnv {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    console.error("[stepfield/api] Invalid environment:", parsed.error.flatten().fieldErrors);
    process.exit(1);
  }
  return parsed.data;
}
