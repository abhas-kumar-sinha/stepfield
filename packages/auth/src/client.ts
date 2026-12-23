import { apiKeyClient } from "@better-auth/api-key/client";
import { passkeyClient } from "@better-auth/passkey/client";
import {
  adminClient,
  organizationClient,
  twoFactorClient,
} from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import { ac, platformAc, platformRoles, roles } from "./permissions";

export interface CreateStepfieldAuthClientOptions {
  /** Base URL of the auth issuer (`https://auth.stepfield.dev` in prod). */
  baseURL: string;
  /** Optional handler invoked when a sign-in requires a second factor. */
  onTwoFactorRedirect?: () => void;
}

/**
 * Typed browser auth client for `console.stepfield.dev` (`apps/app`).
 * Uses `credentials: "include"` so `SameSite=Lax` cookies flow cleanly between
 * `console.stepfield.dev` and `auth.stepfield.dev`.
 */
export function createStepfieldAuthClient(
  options: CreateStepfieldAuthClientOptions | string,
) {
  const opts: CreateStepfieldAuthClientOptions =
    typeof options === "string" ? { baseURL: options } : options;

  return createAuthClient({
    baseURL: opts.baseURL,
    fetchOptions: {
      credentials: "include",
    },
    plugins: [
      organizationClient({
        ac,
        roles,
      }),
      apiKeyClient(),
      passkeyClient(),
      twoFactorClient({
        onTwoFactorRedirect: opts.onTwoFactorRedirect,
      }),
      adminClient({
        ac: platformAc,
        roles: platformRoles,
      }),
    ],
  });
}

export type StepfieldAuthClient = ReturnType<typeof createStepfieldAuthClient>;
