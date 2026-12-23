import { createHmac, timingSafeEqual } from "node:crypto";
import type {
  ConnectorCredentials,
  ConnectorDryRunResult,
  ConnectorExecuteResult,
  ConnectorLogEntry,
  ConnectorVerifyResult,
  ProviderConnector,
  SyncedDeployment,
  SyncedService,
} from "./types";

const GITHUB_API = "https://api.github.com";

function ghHeaders(token: string): Record<string, string> {
  return {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "stepfield-control-plane/1.0",
  };
}

export function createGitHubConnector(
  fetchImpl: typeof fetch = fetch,
): ProviderConnector {
  return {
    provider: "github",
    fetchImpl,

    async verify(creds: ConnectorCredentials): Promise<ConnectorVerifyResult> {
      const res = await fetchImpl(`${GITHUB_API}/user`, {
        headers: ghHeaders(creds.token),
      });
      if (!res.ok) {
        return { ok: false, message: `GitHub API returned ${res.status}` };
      }
      const data = (await res.json()) as { id?: number; login?: string };
      return {
        ok: true,
        externalAccountId: data.id ? String(data.id) : data.login,
        accountLabel: data.login,
      };
    },

    async listResources(creds: ConnectorCredentials): Promise<SyncedService[]> {
      const res = await fetchImpl(`${GITHUB_API}/user/repos?per_page=30&sort=pushed`, {
        headers: ghHeaders(creds.token),
      });
      if (!res.ok) {
        throw new Error(`GitHub listResources failed (${res.status})`);
      }
      const repos = (await res.json()) as Array<{
        id: number;
        full_name: string;
        html_url: string;
        default_branch: string;
        private: boolean;
        pushed_at: string | null;
      }>;

      return repos.map((repo) => ({
        externalId: repo.full_name,
        name: repo.full_name,
        kind: "repo",
        url: repo.html_url,
        region: null,
        status: "healthy",
        metadata: {
          repoId: repo.id,
          defaultBranch: repo.default_branch,
          private: repo.private,
          pushedAt: repo.pushed_at,
        },
      }));
    },

    async listDeployments(
      creds: ConnectorCredentials,
      options,
    ): Promise<SyncedDeployment[]> {
      const limit = Math.min(options?.limit ?? 15, 50);
      const repoName = options?.resourceId;
      if (!repoName) {
        const repos = await this.listResources(creds);
        const first = repos[0];
        if (!first) return [];
        return this.listDeployments(creds, { resourceId: first.externalId, limit });
      }

      const res = await fetchImpl(
        `${GITHUB_API}/repos/${repoName}/commits?per_page=${limit}`,
        { headers: ghHeaders(creds.token) },
      );
      if (!res.ok) {
        throw new Error(`GitHub listDeployments failed (${res.status})`);
      }

      const commits = (await res.json()) as Array<{
        sha: string;
        html_url: string;
        commit: {
          message: string;
          author?: { name?: string; date?: string };
        };
      }>;

      return commits.map((c) => {
        const ts = c.commit.author?.date ? new Date(c.commit.author.date) : new Date();
        return {
          externalDeploymentId: `${repoName}@${c.sha.slice(0, 12)}`,
          serviceExternalId: repoName,
          commitSha: c.sha,
          commitMessage: c.commit.message.split("\n")[0] ?? null,
          branch: "main",
          environment: "production",
          status: "ready",
          url: c.html_url,
          preview: false,
          startedAt: ts,
          finishedAt: ts,
          metadata: {
            author: c.commit.author?.name ?? null,
            repo: repoName,
          },
        };
      });
    },

    async tailLogs(
      creds: ConnectorCredentials,
      options,
    ): Promise<ConnectorLogEntry[]> {
      const limit = Math.min(options?.limit ?? 10, 30);
      const repos = await this.listResources(creds);
      const repo = repos[0];
      if (!repo) return [];

      const res = await fetchImpl(
        `${GITHUB_API}/repos/${repo.externalId}/actions/runs?per_page=${limit}`,
        { headers: ghHeaders(creds.token) },
      );
      if (!res.ok) return [];

      const data = (await res.json()) as {
        workflow_runs?: Array<{
          id: number;
          name: string;
          conclusion: string | null;
          status: string;
          head_sha: string;
          created_at: string;
        }>;
      };

      return (data.workflow_runs ?? []).map((run) => ({
        id: `gh-run-${run.id}`,
        timestamp: run.created_at,
        level:
          run.conclusion === "failure"
            ? "error"
            : run.conclusion === "cancelled"
              ? "warn"
              : "info",
        serviceName: repo.externalId,
        deploymentId: run.head_sha.slice(0, 12),
        message: `Workflow "${run.name}" ${run.status}${run.conclusion ? ` (${run.conclusion})` : ""} @ ${run.head_sha.slice(0, 7)}`,
      }));
    },

    async dryRun(
      _creds: ConnectorCredentials,
      action: string,
      payload: Record<string, unknown>,
    ): Promise<ConnectorDryRunResult> {
      return {
        ok: true,
        action,
        summary: `Dry-run validated for GitHub action "${action}".`,
        diff: payload,
        warnings: ["GitHub source mutations require human review and PR merge."],
      };
    },

    async execute(
      _creds: ConnectorCredentials,
      action: string,
      _payload: Record<string, unknown>,
    ): Promise<ConnectorExecuteResult> {
      return {
        ok: false,
        summary: `Direct mutation "${action}" on GitHub is not enabled automatically; open a revert PR after approval.`,
      };
    },

    verifyWebhook(rawBody: string, signatureHeader: string | undefined, secret: string): boolean {
      if (!signatureHeader?.startsWith("sha256=")) return false;
      const expected = `sha256=${createHmac("sha256", secret).update(rawBody).digest("hex")}`;
      const a = Buffer.from(signatureHeader);
      const b = Buffer.from(expected);
      return a.length === b.length && timingSafeEqual(a, b);
    },
  };
}
