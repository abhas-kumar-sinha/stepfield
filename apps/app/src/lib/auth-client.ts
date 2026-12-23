import { createStepfieldAuthClient } from "@stepfield/auth/client";
import { CONSOLE_CONFIG } from "./config";

export const authClient = createStepfieldAuthClient({
  baseURL: CONSOLE_CONFIG.authUrl,
  onTwoFactorRedirect: () => {
    if (typeof window !== "undefined") {
      window.location.href = "/two-factor";
    }
  },
});
