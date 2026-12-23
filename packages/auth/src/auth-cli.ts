import { apiKey } from "@better-auth/api-key";
import { cimd } from "@better-auth/cimd";
import { fetchClientMetadataResource } from "@better-auth/cimd/node";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { mcp } from "@better-auth/mcp";
import { passkey } from "@better-auth/passkey";
import { betterAuth } from "better-auth";
import { admin, jwt, organization, twoFactor } from "better-auth/plugins";
import {
  MCP_SCOPES,
  STEPFIELD_AUTH_ISSUER,
  STEPFIELD_CONSOLE_ORIGIN,
  STEPFIELD_MCP_RESOURCE,
} from "./mcp";
import { ac, platformAc, platformRoles, roles } from "./permissions";

/**
 * Minimal static auth instance strictly for `better-auth generate` schema
 * introspection. Do NOT import this at runtime — use `createAuth()` from
 * `@stepfield/auth/server`.
 */
export const auth = betterAuth({
  appName: "Stepfield",
  baseURL: STEPFIELD_AUTH_ISSUER,
  secret: "cli-schema-generation-placeholder-secret-32chars",
  disabledPaths: ["/token"],
  database: drizzleAdapter({} as never, {
    provider: "pg",
    schemaName: "auth",
  }),
  plugins: [
    jwt({ disableSettingJwtHeader: true }),
    organization({
      ac,
      roles,
      creatorRole: "owner",
      allowUserToCreateOrganization: true,
      membershipLimit: 500,
    }),
    apiKey({
      references: "organization",
      defaultPrefix: "sf_org_",
      enableMetadata: true,
    }),
    passkey({
      rpName: "Stepfield",
      rpID: "stepfield.dev",
      origin: STEPFIELD_CONSOLE_ORIGIN,
    }),
    twoFactor({
      issuer: "Stepfield",
      allowPasswordless: true,
    }),
    admin({
      ac: platformAc,
      roles: platformRoles,
      adminRoles: ["platform_admin"],
      defaultRole: "user",
    }),
    mcp({
      loginPage: `${STEPFIELD_CONSOLE_ORIGIN}/sign-in`,
      consentPage: `${STEPFIELD_CONSOLE_ORIGIN}/oauth/consent`,
      resource: STEPFIELD_MCP_RESOURCE,
      scopes: [...MCP_SCOPES],
      refreshTokenReuseInterval: 0,
    }),
    cimd({
      fetchClientMetadataResource,
      metadataProfile: "mcp-2026-07-28",
    }),
  ],
});
