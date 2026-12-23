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

const VERCEL_API = "https://api.vercel.com";

function appendTeamId(path: string, teamId?: string): string {
  if (!teamId) return path;
  const sep = path.includes("?") ? "&" : "?";
  return `${path}${sep}teamId=${encodeURIComponent(teamId)}`;
}

function mapVercelState(
  state: string | undefined,
): SyncedDeployment["status"] {
  switch ((state ?? "").toUpperCase()) {
    case "READY":
      return "ready";
    case "ERROR":
      return "error";
    case "BUILDING":
    case "INITIALIZING":
      return "building";
    case "CANCELED":
      return "canceled";
    default:
      return "queued";
  }
}

export function createVercelConnector(
  fetchImpl: typeof fetch = fetch,
): ProviderConnector {
  return {
    provider: "vercel",
    fetchImpl,

    async verify(creds: ConnectorCredentials): Promise<ConnectorVerifyResult> {
      const res = await fetchImpl(`${VERCEL_API}/v2/user`, {
        headers: { Authorization: `Bearer ${creds.token}` },
      });
      if (!res.ok) {
        return { ok: false, message: `Vercel API returned ${res.status}` };
      }
      const data = (await res.json()) as {
        user?: { id?: string; username?: string; email?: string };
      };
      return {
        ok: true,
        externalAccountId: creds.teamId ?? data.user?.id,
        accountLabel: creds.teamId
          ? `team:${creds.teamId}`
          : (data.user?.username ?? data.user?.email),
      };
    },

    async listResources(creds: ConnectorCredentials): Promise<SyncedService[]> {
      const res = await fetchImpl(
        `${VERCEL_API}${appendTeamId("/v9/projects?limit=50", creds.teamId)}`,
        { headers: { Authorization: `Bearer ${creds.token}` } },
      );
      if (!res.ok) {
        throw new Error(`Vercel listResources failed (${res.status})`);
      }
      const data = (await res.json()) as {
        projects?: Array<{
          id: string;
          name: string;
          framework?: string | null;
          targets?: { production?: { url?: string; readyState?: string } };
          link?: { org?: string; repo?: string };
        }>;
      };

      return (data.projects ?? []).map((p) => {
        const prodState = p.targets?.production?.readyState;
        return {
          externalId: p.id,
          name: p.name,
          kind: "frontend",
          url: p.targets?.production?.url
            ? `https://${p.targets.production.url}`
            : null,
          region: "global-edge",
          status:
            prodState === "READY"
              ? "healthy"
              : prodState === "ERROR"
                ? "down"
                : "unknown",
          metadata: {
            framework: p.framework ?? null,
            repo:
              p.link?.org && p.link?.repo
                ? `${p.link.org}/${p.link.repo}`
                : null,
          },
        };
      });
    },

    async listDeployments(
      creds: ConnectorCredentials,
      options,
    ): Promise<SyncedDeployment[]> {
      const limit = Math.min(options?.limit ?? 20, 100);
      let path = `/v6/deployments?limit=${limit}`;
      if (options?.resourceId) {
        path += `&projectId=${encodeURIComponent(options.resourceId)}`;
      }
      const res = await fetchImpl(
        `${VERCEL_API}${appendTeamId(path, creds.teamId)}`,
        { headers: { Authorization: `Bearer ${creds.token}` } },
      );
      if (!res.ok) {
        throw new Error(`Vercel listDeployments failed (${res.status})`);
      }
      const data = (await res.json()) as {
        deployments?: Array<{
          uid: string;
          name: string;
          projectId?: string;
          url?: string;
          state?: string;
          target?: string | null;
          created?: number;
          ready?: number;
          meta?: {
            githubCommitSha?: string;
            githubCommitMessage?: string;
            githubCommitRef?: string;
          };
        }>;
      };

      return (data.deployments ?? []).map((d) => ({
        externalDeploymentId: d.uid,
        serviceExternalId: d.projectId ?? d.name,
        commitSha: d.meta?.githubCommitSha ?? null,
        commitMessage: d.meta?.githubCommitMessage ?? null,
        branch: d.meta?.githubCommitRef ?? null,
        environment: d.target === "production" ? "production" : "preview",
        status: mapVercelState(d.state),
        url: d.url ? `https://${d.url}` : null,
        preview: d.target !== "production",
        startedAt: new Date(d.created ?? Date.now()),
        finishedAt: d.ready ? new Date(d.ready) : null,
        metadata: { projectName: d.name },
      }));
    },

    async tailLogs(
      creds: ConnectorCredentials,
      options,
    ): Promise<ConnectorLogEntry[]> {
      const deploymentId = options?.deploymentId;
      if (!deploymentId) return [];

      const res = await fetchImpl(
        `${VERCEL_API}${appendTeamId(`/v3/deployments/${encodeURIComponent(deploymentId)}/events`, creds.teamId)}`,
        { headers: { Authorization: `Bearer ${creds.token}` } },
      );
      if (!res.ok) return [];

      const events = (await res.json()) as Array<{
        id?: string;
        type?: string;
        created?: number;
        text?: string;
        payload?: { text?: string };
      }>;
      const limit = options?.limit ?? 100;
      return events.slice(-limit).map((ev, idx) => ({
        id: ev.id ?? `vercel-ev-${idx}`,
        timestamp: new Date(ev.created ?? Date.now()).toISOString(),
        level:
          ev.type === "stderr" || ev.type === "error"
            ? "error"
            : ev.type === "warning"
              ? "warn"
              : "info",
        serviceName: "vercel",
        deploymentId,
        message: ev.text ?? ev.payload?.text ?? "",
      }));
    },

    async dryRun(
      creds: ConnectorCredentials,
      action: string,
      payload: Record<string, unknown>,
    ): Promise<ConnectorDryRunResult> {
      if (action === "deployment:rollback") {
        const targetDeploymentId = String(payload.targetDeploymentId ?? "");
        const projectId = String(payload.projectId ?? "");
        if (!targetDeploymentId || !projectId) {
          return {
            ok: false,
            action,
            summary: "Missing projectId or targetDeploymentId for rollback dry-run.",
            diff: payload,
            warnings: ["Specify both projectId and targetDeploymentId."],
          };
        }

        const res = await fetchImpl(
          `${VERCEL_API}${appendTeamId(`/v13/deployments/${encodeURIComponent(targetDeploymentId)}`, creds.teamId)}`,
          { headers: { Authorization: `Bearer ${creds.token}` } },
        );
        if (!res.ok) {
          return {
            ok: false,
            action,
            summary: `Rollback target ${targetDeploymentId} not found (${res.status}).`,
            diff: payload,
            warnings: ["Confirm deployment exists and token has read access."],
          };
        }
        const dep = (await res.json()) as { readyState?: string; url?: string };
        const ready = dep.readyState === "READY";
        return {
          ok: ready,
          action,
          summary: ready
            ? `Rollback target ${targetDeploymentId} is READY (${dep.url ?? "no url"}).`
            : `Rollback target ${targetDeploymentId} is in state ${dep.readyState ?? "UNKNOWN"}.`,
          diff: { projectId, targetDeploymentId, readyState: dep.readyState, url: dep.url },
          warnings: ready ? [] : ["Only READY deployments can be rolled back."],
        };
      }

      return {
        ok: true,
        action,
        summary: `Dry-run queued for Vercel action "${action}".`,
        diff: payload,
        warnings: ["Human approval required before modifying Vercel production state."],
      };
    },

    async execute(
      creds: ConnectorCredentials,
      action: string,
      payload: Record<string, unknown>,
    ): Promise<ConnectorExecuteResult> {
      if (action === "deployment:rollback") {
        const projectId = String(payload.projectId ?? "");
        const targetDeploymentId = String(payload.targetDeploymentId ?? "");
        const res = await fetchImpl(
          `${VERCEL_API}${appendTeamId(`/v10/projects/${encodeURIComponent(projectId)}/rollback/${encodeURIComponent(targetDeploymentId)}`, creds.teamId)}`,
          {
            method: "POST",
            headers: { Authorization: `Bearer ${creds.token}` },
          },
        );
        if (!res.ok) {
          const text = await res.text().catch(() => "");
          return {
            ok: false,
            summary: `Vercel rollback failed (${res.status}): ${text.slice(0, 200)}`,
          };
        }
        return {
          ok: true,
          summary: `Rolled back Vercel project ${projectId} to ${targetDeploymentId}.`,
          externalActionId: targetDeploymentId,
        };
      }

      return {
        ok: false,
        summary: `Unsupported Vercel execution action: ${action}`,
      };
    },

    verifyWebhook(rawBody: string, signatureHeader: string | undefined, secret: string): boolean {
      if (!signatureHeader) return false;
      const expected = createHmac("sha1", secret).update(rawBody).digest("hex");
      const a = Buffer.from(signatureHeader);
      const b = Buffer.from(expected);
      return a.length === b.length && timingSafeEqual(a, b);
    },
  };
}
