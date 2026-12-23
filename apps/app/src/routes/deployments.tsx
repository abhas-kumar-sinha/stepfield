import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { RotateCcw } from "lucide-react";
import { useState } from "react";
import {
  EmptyState,
  PageHeader,
  StatusPill,
  TableSkeleton,
  formatRelative,
  secondaryButtonClass,
} from "~/components/ui";
import { api } from "~/lib/api";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/deployments")({
  component: DeploymentsPage,
});

function DeploymentsPage() {
  const { data: session } = authClient.useSession();
  const orgId = session?.session?.activeOrganizationId ?? undefined;
  const queryClient = useQueryClient();
  const [notice, setNotice] = useState("");

  const deps = useQuery({
    queryKey: ["deployments", orgId],
    queryFn: () => api.listDeployments(orgId),
    enabled: Boolean(session?.user),
  });

  const proposeRollback = useMutation({
    mutationFn: (payload: {
      provider: string;
      projectId: string;
      targetDeploymentId: string;
    }) =>
      api.createApproval(
        {
          action: "deployment:rollback",
          targetSummary: `Rollback ${payload.provider} deployment to ${payload.targetDeploymentId}`,
          payload,
          expiresInMinutes: 60,
        },
        orgId,
      ),
    onSuccess: (created) => {
      setNotice(`Queued rollback proposal ${created.id.slice(0, 8)} for human approval.`);
      void queryClient.invalidateQueries({ queryKey: ["approvals"] });
    },
  });

  return (
    <div>
      <PageHeader
        title="Deployments"
        description="Unified release history across connected providers. Rollback actions always pass through the approval queue."
      />

      {notice ? (
        <div className="mb-4 rounded-xl border border-status-ok/30 bg-status-ok/10 px-4 py-2.5 text-xs text-status-ok">
          {notice}
        </div>
      ) : null}

      {deps.isLoading ? (
        <TableSkeleton rows={8} />
      ) : (deps.data?.items ?? []).length === 0 ? (
        <EmptyState
          title="No deployments found"
          description="Sync a GitHub or Vercel connection to populate deployment history and commit SHAs."
        />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-medium">Commit / ID</th>
                <th className="px-4 py-2.5 font-medium">Message</th>
                <th className="px-4 py-2.5 font-medium">Provider</th>
                <th className="px-4 py-2.5 font-medium">Environment</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 font-medium">Started</th>
                <th className="px-4 py-2.5 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {(deps.data?.items ?? []).map((dep) => (
                <tr key={dep.id} className="hover:bg-surface/60">
                  <td className="px-4 py-2.5 font-mono text-xs text-accent-ink">
                    {dep.commitSha?.slice(0, 7) ?? dep.externalDeploymentId.slice(0, 8)}
                  </td>
                  <td className="max-w-72 truncate px-4 py-2.5 text-foreground">
                    {dep.commitMessage ?? "—"}
                  </td>
                  <td className="px-4 py-2.5 text-xs text-muted-foreground">
                    {dep.provider}
                  </td>
                  <td className="px-4 py-2.5 text-xs text-muted-foreground">
                    {dep.environment}
                  </td>
                  <td className="px-4 py-2.5">
                    <StatusPill status={dep.status} />
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs tabular-nums text-muted-foreground">
                    {formatRelative(dep.startedAt)}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    {dep.status === "ready" && dep.provider === "vercel" ? (
                      <button
                        type="button"
                        disabled={proposeRollback.isPending}
                        onClick={() =>
                          proposeRollback.mutate({
                            provider: dep.provider,
                            projectId: String(dep.metadata.projectName ?? dep.serviceId ?? ""),
                            targetDeploymentId: dep.externalDeploymentId,
                          })
                        }
                        className={`${secondaryButtonClass} h-7.5 px-2.5 text-xs`}
                      >
                        <RotateCcw className="size-3" />
                        Propose rollback
                      </button>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
