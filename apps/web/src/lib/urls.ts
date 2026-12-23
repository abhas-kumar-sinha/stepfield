/**
 * Canonical product console origin for `apps/web` redirect CTAs.
 * Defaults to localhost:3001 in local dev and console.stepfield.dev in production.
 */
export const CONSOLE_URL = (
  process.env.NEXT_PUBLIC_CONSOLE_URL ??
  (process.env.NODE_ENV === "development"
    ? "http://localhost:3001"
    : "https://console.stepfield.dev")
).replace(/\/$/, "");

export const CONSOLE_SIGN_IN_URL = `${CONSOLE_URL}/sign-in`;
export const CONSOLE_SIGN_UP_URL = `${CONSOLE_URL}/sign-up`;
