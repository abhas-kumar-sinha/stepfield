import { PROVIDER_CATALOG } from "@stepfield/connectors/catalog";
import type { ProviderId } from "@stepfield/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { RefreshCw, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  EmptyState,
  PageHeader,
  StatusPill,
  TableSkeleton,
  formatRelative,
  inputClass,
  primaryButtonClass,
  secondaryButtonClass,
} from "~/components/ui";
import { api } from "~/lib/api";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/connections")({
  component: ConnectionsPage,
});

function ConnectionsPage() {
  const { data: session } = authClient.useSession();
  const orgId = session?.session?.activeOrganizationId ?? undefined;
  const queryClient = useQueryClient();

  const [selectedProvider, setSelectedProvider] = useState<ProviderId>("github");
  const [displayName, setDisplayName] = useState("");
  const [token, setToken] = useState("");
  const [teamId, setTeamId] = useState("");
  const [webhookSecret, setWebhookSecret] = useState("");
  const [feedback, setFeedback] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  const connections = useQuery({
    queryKey: ["connections", orgId],
    queryFn: () => api.listConnections(orgId),
    enabled: Boolean(session?.user),
  });

  const activeCatalogEntry = PROVIDER_CATALOG.find((p) => p.id === selectedProvider)!;

  const createMutation = useMutation({
    mutationFn: () =>
      api.createConnection(
        {
          provider: selectedProvider,
          displayName: displayName.trim() || `${activeCatalogEntry.name} connection`,
          scopes: [...activeCatalogEntry.leastPrivilegeScopes],
          credentials: {
            token: token.trim(),
            ...(teamId.trim() ? { teamId: teamId.trim() } : {}),
            ...(webhookSecret.trim() ? { webhookSecret: webhookSecret.trim() } : {}),
          },
        },
        orgId,
      ),
    onSuccess: (created) => {
      setToken("");
      setWebhookSecret("");
      setDisplayName("");
      setFeedback({
        kind: "ok",
        text: `Verified and encrypted ${created.displayName} (KEK v${created.kmsKeyVersion}). Initial sync started.`,
      });
      void queryClient.invalidateQueries({ queryKey: ["connections"] });
      void queryClient.invalidateQueries({ queryKey: ["overview"] });
    },
    onError: (err) => {
      setFeedback({
        kind: "error",
        text: err instanceof Error ? err.message : "Could not save connection.",
      });
    },
  });

  const syncMutation = useMutation({
    mutationFn: (id: string) => api.syncConnection(id, orgId),
    onSuccess: (res) => {
      setFeedback({
        kind: res.status === "error" ? "error" : "ok",
        text:
          res.message ??
          `Synced ${res.servicesSynced} services and ${res.deploymentsSynced} deployments.`,
      });
      void queryClient.invalidateQueries({ queryKey: ["connections"] });
      void queryClient.invalidateQueries({ queryKey: ["overview"] });
      void queryClient.invalidateQueries({ queryKey: ["deployments"] });
      void queryClient.invalidateQueries({ queryKey: ["topology"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.deleteConnection(id, orgId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["connections"] });
      void queryClient.invalidateQueries({ queryKey: ["overview"] });
    },
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    createMutation.mutate();
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Connections"
        description="Zero-migration provider credentials stored with AES-256-GCM envelope encryption. Secrets are never returned to browsers or MCP clients."
      />

      {feedback ? (
        <div
          role={feedback.kind === "error" ? "alert" : "status"}
          className={`rounded-xl border px-4 py-2.5 text-xs ${
            feedback.kind === "error"
              ? "border-status-alert/35 bg-accent-soft text-accent-ink"
              : "border-status-ok/30 bg-status-ok/10 text-status-ok"
          }`}
        >
          {feedback.text}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <form
          onSubmit={onSubmit}
          className="space-y-4 rounded-2xl border border-border bg-card p-5"
        >
          <h2 className="text-sm font-medium text-foreground">Add encrypted connection</h2>

          <div>
            <label htmlFor="provider" className="mb-1.5 block text-xs font-medium text-foreground">
              Provider
            </label>
            <select
              id="provider"
              value={selectedProvider}
              onChange={(e) => setSelectedProvider(e.target.value as ProviderId)}
              className={inputClass}
            >
              {PROVIDER_CATALOG.filter((p) => p.status === "live").map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-muted-foreground">{activeCatalogEntry.note}</p>
          </div>

          <div>
            <label htmlFor="displayName" className="mb-1.5 block text-xs font-medium text-foreground">
              Display name
            </label>
            <input
              id="displayName"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder={`Production ${activeCatalogEntry.name}`}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="token" className="mb-1.5 block text-xs font-medium text-foreground">
              {activeCatalogEntry.tokenLabel}
            </label>
            <input
              id="token"
              type="password"
              required
              minLength={8}
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Paste scoped token…"
              className={`${inputClass} font-mono`}
            />
            <p className="mt-1.5 text-xs text-muted-foreground">{activeCatalogEntry.tokenHint}</p>
          </div>

          {activeCatalogEntry.supportsTeamId ? (
            <div>
              <label htmlFor="teamId" className="mb-1.5 block text-xs font-medium text-foreground">
                Team ID (optional)
              </label>
              <input
                id="teamId"
                value={teamId}
                onChange={(e) => setTeamId(e.target.value)}
                placeholder="team_..."
                className={`${inputClass} font-mono`}
              />
            </div>
          ) : null}

          {activeCatalogEntry.supportsWebhookSecret ? (
            <div>
              <label htmlFor="whSecret" className="mb-1.5 block text-xs font-medium text-foreground">
                Webhook signing secret (optional)
              </label>
              <input
                id="whSecret"
                type="password"
                value={webhookSecret}
                onChange={(e) => setWebhookSecret(e.target.value)}
                placeholder="Used to verify HMAC webhooks"
                className={`${inputClass} font-mono`}
              />
            </div>
          ) : null}

          <button
            type="submit"
            disabled={createMutation.isPending}
            className={`${primaryButtonClass} w-full`}
          >
            {createMutation.isPending ? "Verifying & encrypting…" : "Verify & connect"}
          </button>
        </form>

        <section>
          <h2 className="mb-3 text-sm font-medium text-foreground">Active connections</h2>
          {connections.isLoading ? (
            <TableSkeleton rows={4} />
          ) : (connections.data?.items ?? []).length === 0 ? (
            <EmptyState
              title="No providers connected"
              description="Add GitHub, Vercel, or Cloudflare DNS-only on the left to start syncing live topology and deployments."
            />
          ) : (
            <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
              {(connections.data?.items ?? []).map((conn) => (
                <div key={conn.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground text-sm">
                        {conn.displayName}
                      </span>
                      <StatusPill status={conn.status} />
                    </div>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {conn.provider} · KEK v{conn.kmsKeyVersion} · synced{" "}
                      {formatRelative(conn.lastSyncedAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={syncMutation.isPending}
                      onClick={() => syncMutation.mutate(conn.id)}
                      className={`${secondaryButtonClass} h-8 px-2.5 text-xs`}
                    >
                      <RefreshCw className="size-3.5" />
                      Sync
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${conn.displayName}`}
                      onClick={() => deleteMutation.mutate(conn.id)}
                      className={`${secondaryButtonClass} h-8 px-2.5 text-xs text-accent-ink`}
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <section>
        <h2 className="mb-3 text-sm font-medium text-foreground">
          Full 18-provider connector catalog
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PROVIDER_CATALOG.map((p) => (
            <div
              key={p.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-foreground">{p.name}</span>
                  <StatusPill status={p.status === "live" ? "active" : "planned"} label={p.status} />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{p.note}</p>
              </div>
              <p className="mt-3 font-mono text-xs text-muted-foreground">
                {p.leastPrivilegeScopes.slice(0, 2).join(", ")}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
