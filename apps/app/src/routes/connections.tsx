import Refresh from "reicon-react/icons/Refresh";
import Trash from "reicon-react/icons/Trash";
import { PROVIDER_CATALOG } from "@stepfield/connectors/catalog";
import type { ProviderId } from "@stepfield/contracts";
import {
  Button,
  Card,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@stepfield/ui";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { QuotaMeter } from "~/components/quota-meter";
import {
  EmptyState,
  PageHeader,
  StatusPill,
  TableSkeleton,
  formatRelative,
} from "~/components/ui";
import { api } from "~/lib/api";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/connections")({
  component: ConnectionsPage,
});

export function ConnectionsPage() {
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
    enabled: Boolean(session?.user && orgId),
  });

  const billing = useQuery({
    queryKey: ["billing", orgId],
    queryFn: () => api.getBilling(orgId),
    enabled: Boolean(session?.user && orgId),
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
      void queryClient.invalidateQueries({ queryKey: ["billing"] });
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
      void queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.deleteConnection(id, orgId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["connections"] });
      void queryClient.invalidateQueries({ queryKey: ["billing"] });
      void queryClient.invalidateQueries({ queryKey: ["overview"] });
    },
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    createMutation.mutate();
  }

  return (
    <div className="space-y-7">
      <PageHeader
        title="Connections"
        description="Organization-level provider credentials stored with AES-256-GCM envelope encryption. Shared safely across projects; secrets are never returned to browsers or MCP clients."
      />

      {billing.data ? (
        <Card padding="compact" className="border-sf-line bg-sf-panel">
          <QuotaMeter
            compact
            label={`${billing.data.planName} plan · Connected providers`}
            used={billing.data.usage.connections.used}
            limit={billing.data.usage.connections.limit}
          />
        </Card>
      ) : null}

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

      <div className="grid gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Card padding="default" className="h-fit border-sf-line bg-sf-panel">
          <form onSubmit={onSubmit} className="space-y-3.5">
            <h2 className="text-sm font-medium text-foreground">Add encrypted connection</h2>

            <div>
              <Label htmlFor="provider" className="mb-1.5">
                Provider
              </Label>
              <Select
                value={selectedProvider}
                onValueChange={(val) => setSelectedProvider(val as ProviderId)}
              >
                <SelectTrigger id="provider" aria-label="Provider" size="md">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PROVIDER_CATALOG.filter((p) => p.status === "live").map((p) => (
                    <SelectItem key={p.id} value={p.id} description={p.category}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="mt-1.5 text-xs text-muted-foreground">{activeCatalogEntry.note}</p>
            </div>

            <div>
              <Label htmlFor="displayName" className="mb-1.5">
                Display name
              </Label>
              <Input
                id="displayName"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={`Production ${activeCatalogEntry.name}`}
              />
            </div>

            <div>
              <Label htmlFor="token" className="mb-1.5">
                {activeCatalogEntry.tokenLabel}
              </Label>
              <Input
                id="token"
                type="password"
                required
                minLength={8}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Paste scoped token…"
                className="font-mono text-xs"
              />
              <p className="mt-1.5 text-xs text-muted-foreground">{activeCatalogEntry.tokenHint}</p>
            </div>

            {activeCatalogEntry.supportsTeamId ? (
              <div>
                <Label htmlFor="teamId" className="mb-1.5">
                  Team ID (optional)
                </Label>
                <Input
                  id="teamId"
                  value={teamId}
                  onChange={(e) => setTeamId(e.target.value)}
                  placeholder="team_..."
                  className="font-mono text-xs"
                />
              </div>
            ) : null}

            {activeCatalogEntry.supportsWebhookSecret ? (
              <div>
                <Label htmlFor="whSecret" className="mb-1.5">
                  Webhook signing secret (optional)
                </Label>
                <Input
                  id="whSecret"
                  type="password"
                  value={webhookSecret}
                  onChange={(e) => setWebhookSecret(e.target.value)}
                  placeholder="Used to verify HMAC webhooks"
                  className="font-mono text-xs"
                />
              </div>
            ) : null}

            <Button
              type="submit"
              size="md"
              disabled={createMutation.isPending}
              className="w-full"
            >
              {createMutation.isPending ? "Verifying & encrypting…" : "Verify & connect"}
            </Button>
          </form>
        </Card>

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
            <div className="divide-y divide-sf-line overflow-hidden rounded-2xl border border-sf-line bg-sf-panel">
              {(connections.data?.items ?? []).map((conn) => (
                <div key={conn.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] font-medium text-foreground">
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
                    <Button
                      variant="secondary"
                      size="xs"
                      disabled={syncMutation.isPending}
                      onClick={() => syncMutation.mutate(conn.id)}
                    >
                      <Refresh size={14} aria-hidden />
                      Sync
                    </Button>
                    <Button
                      variant="danger"
                      size="xs"
                      aria-label={`Remove ${conn.displayName}`}
                      onClick={() => deleteMutation.mutate(conn.id)}
                    >
                      <Trash size={14} aria-hidden />
                    </Button>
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
              className="flex flex-col justify-between rounded-2xl border border-sf-line bg-sf-panel p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-medium text-foreground">{p.name}</span>
                  <StatusPill status={p.status === "live" ? "active" : "planned"} label={p.status} />
                </div>
                <p className="mt-1.5 text-xs/relaxed text-muted-foreground">{p.note}</p>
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
