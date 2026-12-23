import { serve } from "@hono/node-server";
import { createStepfieldMcpGuard } from "@stepfield/auth/verify";
import { createStepfieldRedis } from "@stepfield/auth/redis";
import { createAuth } from "@stepfield/auth/server";
import { createDb } from "@stepfield/db/client";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { loadEnv } from "./env";

const env = loadEnv();
const isProduction = env.NODE_ENV === "production";

const authHost = new URL(env.BETTER_AUTH_URL).hostname.toLowerCase();
const apiHost = new URL(env.STEPFIELD_API_URL).hostname.toLowerCase();
const consoleOrigin = env.STEPFIELD_CONSOLE_URL.replace(/\/$/, "");
const authOrigin = env.BETTER_AUTH_URL.replace(/\/$/, "");
const apiOrigin = env.STEPFIELD_API_URL.replace(/\/$/, "");

const trustedOrigins = Array.from(
  new Set([
    consoleOrigin,
    authOrigin,
    apiOrigin,
    ...(isProduction
      ? []
      : ["http://localhost:3000", "http://localhost:3001", "http://localhost:4200"]),
  ]),
);

const dbBundle = createDb({ connectionString: env.DATABASE_URL });
const redis = createStepfieldRedis(env.REDIS_URL);

const adminUserIds = env.STEPFIELD_ADMIN_USER_IDS.split(",")
  .map((id) => id.trim())
  .filter(Boolean);

const auth = createAuth({
  db: dbBundle.db,
  redis,
  secret: env.BETTER_AUTH_SECRET,
  baseURL: authOrigin,
  consoleURL: consoleOrigin,
  trustedOrigins,
  cookieDomain: env.STEPFIELD_COOKIE_DOMAIN || undefined,
  passkeyRpID: env.STEPFIELD_PASSKEY_RP_ID || undefined,
  mcpResource: env.STEPFIELD_MCP_RESOURCE,
  adminUserIds,
  enableDcrFallback: env.STEPFIELD_ENABLE_DCR_FALLBACK,
  isProduction,
  socialProviders: {
    ...(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET
      ? {
          github: {
            clientId: env.GITHUB_CLIENT_ID,
            clientSecret: env.GITHUB_CLIENT_SECRET,
          },
        }
      : {}),
    ...(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
          },
        }
      : {}),
  },
});

const app = new Hono();

app.use(
  "*",
  cors({
    origin: (origin) => (origin && trustedOrigins.includes(origin) ? origin : null),
    allowHeaders: ["Content-Type", "Authorization", "x-api-key", "DPoP"],
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length", "WWW-Authenticate"],
    credentials: true,
    maxAge: 600,
  }),
);

function getRequestHost(hostHeader: string | undefined): string {
  return (hostHeader ?? "").split(":")[0]?.toLowerCase() ?? "";
}

function isAuthFace(hostHeader: string | undefined): boolean {
  if (!isProduction) return true;
  return getRequestHost(hostHeader) === authHost;
}

function isApiFace(hostHeader: string | undefined): boolean {
  if (!isProduction) return true;
  const host = getRequestHost(hostHeader);
  return host === apiHost || host === "localhost" || host === "127.0.0.1";
}

// Health check (safe on both faces + localhost Docker healthcheck)
app.get("/health", async (c) => {
  try {
    await dbBundle.ping();
    const redisPong = await redis.ping();
    return c.json({
      ok: true,
      service: "stepfield-api",
      postgres: "ok",
      redis: redisPong === "PONG" ? "ok" : redisPong,
      time: new Date().toISOString(),
    });
  } catch (err) {
    console.error("[stepfield/api] Health check failed:", err);
    return c.json({ ok: false, service: "stepfield-api" }, 503);
  }
});

// Authorization Server face (auth.stepfield.dev)
app.on(["GET", "POST", "OPTIONS"], "/api/auth/*", (c) => {
  if (!isAuthFace(c.req.header("host"))) {
    return c.json({ error: "not_found" }, 404);
  }
  return auth.handler(c.req.raw);
});

app.get("/.well-known/oauth-authorization-server", (c) => {
  if (!isAuthFace(c.req.header("host"))) {
    return c.json({ error: "not_found" }, 404);
  }
  return auth.handler(c.req.raw);
});

app.get("/.well-known/oauth-authorization-server/*", (c) => {
  if (!isAuthFace(c.req.header("host"))) {
    return c.json({ error: "not_found" }, 404);
  }
  return auth.handler(c.req.raw);
});

app.get("/.well-known/openid-configuration", (c) => {
  if (!isAuthFace(c.req.header("host"))) {
    return c.json({ error: "not_found" }, 404);
  }
  return auth.handler(c.req.raw);
});

app.get("/.well-known/openid-configuration/*", (c) => {
  if (!isAuthFace(c.req.header("host"))) {
    return c.json({ error: "not_found" }, 404);
  }
  return auth.handler(c.req.raw);
});

app.get("/.well-known/jwks.json", (c) => {
  if (!isAuthFace(c.req.header("host"))) {
    return c.json({ error: "not_found" }, 404);
  }
  return auth.handler(c.req.raw);
});

// Resource Server face (api.stepfield.dev) — RFC 9728 Protected Resource Metadata
app.get("/.well-known/oauth-protected-resource", (c) => {
  if (!isApiFace(c.req.header("host"))) {
    return c.json({ error: "not_found" }, 404);
  }
  return auth.handler(c.req.raw);
});

app.get("/.well-known/oauth-protected-resource/*", (c) => {
  if (!isApiFace(c.req.header("host"))) {
    return c.json({ error: "not_found" }, 404);
  }
  return auth.handler(c.req.raw);
});

app.get("/api/v1/me", async (c) => {
  if (!isApiFace(c.req.header("host"))) {
    return c.json({ error: "not_found" }, 404);
  }
  const session = await auth.api.getSession({ headers: c.req.raw.headers });
  if (!session) {
    return c.json({ error: "unauthorized" }, 401);
  }
  return c.json({
    user: {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      image: session.user.image,
      role: session.user.role,
    },
    session: {
      id: session.session.id,
      activeOrganizationId: session.session.activeOrganizationId,
      expiresAt: session.session.expiresAt,
    },
  });
});

const protectedMcpHandler = createStepfieldMcpGuard(
  {
    auth,
    redis,
    resource: env.STEPFIELD_MCP_RESOURCE,
    issuer: authOrigin,
  },
  async (_request, claims) =>
    new Response(
      JSON.stringify({
        jsonrpc: "2.0",
        error: {
          code: -32601,
          message: "Stepfield MCP tool registry is not enabled yet.",
          data: { sub: claims.sub, org_id: claims.org_id ?? null },
        },
        id: null,
      }),
      { status: 501, headers: { "Content-Type": "application/json" } },
    ),
);

app.post("/mcp", (c) => {
  if (!isApiFace(c.req.header("host"))) {
    return c.json({ error: "not_found" }, 404);
  }
  return protectedMcpHandler(c.req.raw);
});

app.notFound((c) => c.json({ error: "not_found" }, 404));

const server = serve(
  {
    fetch: app.fetch,
    hostname: env.HOST,
    port: env.PORT,
  },
  (info) => {
    console.log(
      `[stepfield/api] Listening on http://${info.address}:${info.port} (auth=${authHost}, api=${apiHost})`,
    );
  },
);

async function shutdown(signal: string) {
  console.log(`[stepfield/api] Received ${signal}, shutting down...`);
  server.close();
  await Promise.allSettled([dbBundle.close(), redis.quit()]);
  process.exit(0);
}

process.on("SIGTERM", () => void shutdown("SIGTERM"));
process.on("SIGINT", () => void shutdown("SIGINT"));
