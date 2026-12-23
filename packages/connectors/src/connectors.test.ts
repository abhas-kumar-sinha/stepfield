import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { describe, it } from "node:test";
import { PROVIDER_CATALOG, getProviderCatalogEntry } from "./catalog";
import { createCloudflareDnsConnector } from "./cloudflare-dns";
import { createGitHubConnector } from "./github";
import { createVercelConnector } from "./vercel";

describe("provider catalog", () => {
  it("lists all 18 Stepfield providers with Cloudflare strictly DNS-only", () => {
    assert.equal(PROVIDER_CATALOG.length, 18);
    const cf = getProviderCatalogEntry("cloudflare_dns");
    assert.equal(cf.category, "dns");
    assert.ok(cf.leastPrivilegeScopes.every((s) => !/worker|r2|billing/i.test(s)));
  });
});

describe("GitHub connector", () => {
  it("verifies HMAC-SHA256 webhook signatures in constant time", () => {
    const gh = createGitHubConnector();
    const body = JSON.stringify({ action: "completed" });
    const sig = `sha256=${createHmac("sha256", "whsec_test").update(body).digest("hex")}`;
    assert.equal(gh.verifyWebhook(body, sig, "whsec_test"), true);
    assert.equal(gh.verifyWebhook(body, "sha256=bad", "whsec_test"), false);
  });

  it("maps repositories and commits using injected fetch", async () => {
    const gh = createGitHubConnector(async (url) => {
      if (String(url).includes("/user/repos")) {
        return new Response(
          JSON.stringify([
            {
              id: 1,
              full_name: "stepfield/web",
              html_url: "https://github.com/stepfield/web",
              default_branch: "main",
              private: true,
              pushed_at: "2026-12-23T10:00:00Z",
            },
          ]),
          { status: 200 },
        );
      }
      return new Response(
        JSON.stringify([
          {
            sha: "abcdef1234567890",
            html_url: "https://github.com/stepfield/web/commit/abcdef1",
            commit: { message: "feat: add board\nbody", author: { name: "Ada" } },
          },
        ]),
        { status: 200 },
      );
    });

    const resources = await gh.listResources({ token: "ghp_test" });
    assert.equal(resources[0]?.name, "stepfield/web");
    const deps = await gh.listDeployments({ token: "ghp_test" }, { resourceId: "stepfield/web" });
    assert.equal(deps[0]?.commitSha, "abcdef1234567890");
    assert.equal(deps[0]?.commitMessage, "feat: add board");
  });
});

describe("Vercel connector", () => {
  it("verifies HMAC-SHA1 webhook signatures and dry-runs rollback targets", async () => {
    const vercel = createVercelConnector(async () => {
      return new Response(
        JSON.stringify({ readyState: "READY", url: "web-abc.vercel.app" }),
        { status: 200 },
      );
    });
    const body = JSON.stringify({ type: "deployment.succeeded" });
    const sig = createHmac("sha1", "vsec_1").update(body).digest("hex");
    assert.equal(vercel.verifyWebhook(body, sig, "vsec_1"), true);
    assert.equal(vercel.verifyWebhook(body, "wrong", "vsec_1"), false);

    const dry = await vercel.dryRun(
      { token: "vcp_test" },
      "deployment:rollback",
      { projectId: "prj_1", targetDeploymentId: "dpl_1" },
    );
    assert.equal(dry.ok, true);
    assert.match(dry.summary, /READY/);
  });
});

describe("Cloudflare DNS-only connector", () => {
  it("lists zones strictly as DNS services", async () => {
    const cf = createCloudflareDnsConnector(async () =>
      new Response(
        JSON.stringify({
          success: true,
          result: [{ id: "zone_1", name: "stepfield.dev", status: "active" }],
        }),
        { status: 200 },
      ),
    );
    const services = await cf.listResources({ token: "cf_dns_test" });
    assert.equal(services[0]?.kind, "dns");
    assert.equal(services[0]?.name, "stepfield.dev");
  });
});
