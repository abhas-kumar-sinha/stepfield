import type { ProviderId } from "@stepfield/contracts";
import { createCloudflareDnsConnector } from "./cloudflare-dns";
import { createGitHubConnector } from "./github";
import type { ProviderConnector } from "./types";
import { createVercelConnector } from "./vercel";

export * from "./catalog";
export * from "./types";
export * from "./github";
export * from "./vercel";
export * from "./cloudflare-dns";

export function getConnector(
  provider: ProviderId,
  fetchImpl?: typeof fetch,
): ProviderConnector | null {
  switch (provider) {
    case "github":
      return createGitHubConnector(fetchImpl);
    case "vercel":
      return createVercelConnector(fetchImpl);
    case "cloudflare_dns":
      return createCloudflareDnsConnector(fetchImpl);
    default:
      return null;
  }
}
