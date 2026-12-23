import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Plug, ShieldAlert } from "lucide-react";
import {
  EmptyState,
  PageHeader,
  StatusPill,
  TableSkeleton,
  formatRelative,
  primaryButtonClass,
  secondaryButtonClass,
} from "~/components/ui";
import { api } from "~/lib/api";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/")({
  component: OverviewPage,
});

function OverviewPage() {
  const { data: session } = authClient.useSession();
  const orgId = session?.session?.activeOrganizationId ?? undefined;

  const overview = useQuery({
    queryKey: ["overview", orgId],
    queryFn: () => api.getOverview(orgId),
    enabled: Boolean(session?.user),
  });

  if (!session?.user) {
    return (
      <div className="py-12">
        <EmptyState
          title="Sign in to open your workspace"
          description="Connect GitHub, Vercel, and Cloudflare DNS-only without migrating hosting. Approve or reject AI agent proposals with full audit trails."
          action={
            <Link to="/sign-in" className={primaryButtonClass}>
              Sign in
              <ArrowRight className="size-4" />
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Overview"
        description="Live release status, connected services, and pending human approvals for your active workspace."
        actions={
          <Link to="/connections" className={secondaryButtonClass}>
            <Plug className="size-4" />
            Connect provider
          </Link>
        }
      />

      {overview.isLoading ? (
        <TableSkeleton rows={6} />
      ) : overview.error ? (
        <EmptyState
          title="Could not load workspace overview"
          description={overview.error instanceof Error ? overview.error.message : "API unavailable."}
        />
      ) : overview.data ? (
        <div className="space-y-6">
          {overview.data.pendingApprovalsCount > 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-status-warn/30 bg-status-warn/8 px-4 py-3 text-sm">
              <div className="flex items-center gap-2.5 text-foreground">
                <ShieldAlert className="size-4 text-status-warn" />
                <span>
                  <strong className="font-medium tabular-nums">
                    {overview.data.pendingApprovalsCount}
                  </strong>{" "}
                  pending production approval
                  {overview.data.pendingApprovalsCount === 1 ? "" : "s"} waiting for review.
                </span>
              </div>
              <Link to="/approvals" className="text-xs font-medium text-accent hover:text-accent-hover">
                Review queue →
              </Link>
            </div>
          ) : null}

          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <dl className="grid grid-cols-2 divide-x divide-y divide-border sm:grid-cols-3 sm:divide-y-0 lg:grid-cols-6">
              {[
                { label: "Connections", value: overview.data.counts.connections },
                { label: "Services", value: overview.data.counts.services },
                { label: "Deploys (24h)", value: overview.data.counts.deployments24h },
                { label: "Open incidents", value: overview.data.counts.openIncidents },
                { label: "Pending approvals", value: overview.data.counts.pendingApprovals },
                { label: "Projects", value: overview.data.counts.projects },
              ].map((stat) => (
                <div key={stat.label} className="px-4 py-3.5">
                  <dt className="text-xs text-muted-foreground">{stat.label}</dt>
                  <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-foreground">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <section>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-medium text-foreground">Recent deployments</h2>
                <Link to="/deployments" className="text-xs text-muted-foreground hover:text-foreground">
                  View all
                </Link>
              </div>
              {overview.data.recentDeployments.length === 0 ? (
                <EmptyState
                  title="No deployments synced yet"
                  description="Connect GitHub or Vercel to stream live releases tied to commit SHAs."
                  action={
                    <Link to="/connections" className={primaryButtonClass}>
                      Add connection
                    </Link>
                  }
                />
              ) : (
                <div className="overflow-x-auto rounded-xl border border-border bg-card">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-border text-xs text-muted-foreground">
                      <tr>
                        <th className="px-4 py-2.5 font-medium">Release</th>
                        <th className="px-4 py-2.5 font-medium">Provider</th>
                        <th className="px-4 py-2.5 font-medium">Status</th>
                        <th className="px-4 py-2.5 text-right font-medium">When</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/70">
                      {overview.data.recentDeployments.map((dep) => (
                        <tr key={dep.id} className="hover:bg-surface/60">
                          <td className="max-w-70 truncate px-4 py-2.5">
                            <span className="font-mono text-xs text-accent-ink">
                              {dep.commitSha?.slice(0, 7) ?? dep.externalDeploymentId.slice(0, 8)}
                            </span>
                            <span className="ml-2 text-foreground">
                              {dep.commitMessage ?? dep.environment}
                            </span>
                          </td>
                          <td className="px-4 py-2.5 text-xs text-muted-foreground">
                            {dep.provider}
                          </td>
                          <td className="px-4 py-2.5">
                            <StatusPill status={dep.status} />
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono text-xs tabular-nums text-muted-foreground">
                            {formatRelative(dep.startedAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-medium text-foreground">Open incidents</h2>
                <Link to="/incidents" className="text-xs text-muted-foreground hover:text-foreground">
                  View all
                </Link>
              </div>
              {overview.data.openIncidents.length === 0 ? (
                <EmptyState
                  title="All clear"
                  description="No unresolved production incidents detected by the sentinel."
                />
              ) : (
                <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
                  {overview.data.openIncidents.map((inc) => (
                    <li key={inc.id} className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-medium text-foreground">{inc.title}</p>
                        <StatusPill status={inc.severity} />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {inc.summary}
                      </p>
                      <div className="mt-2 flex items-center gap-3 font-mono text-xs text-muted-foreground">
                        {inc.rootCauseCommitSha ? (
                          <span className="text-accent-ink">
                            commit {inc.rootCauseCommitSha.slice(0, 7)}
                          </span>
                        ) : null}
                        <span>{formatRelative(inc.detectedAt)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      ) : null}
    </div>
  );
}
