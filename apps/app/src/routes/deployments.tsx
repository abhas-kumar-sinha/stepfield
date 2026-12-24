import Undo from "reicon-react/icons/Undo";
import { Button } from "@stepfield/ui";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ProjectFilter } from "~/components/project-filter";
import {
  EmptyState,
  PageHeader,
  StatusPill,
  TableSkeleton,
  formatRelative,
} from "~/components/ui";
import { api } from "~/lib/api";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/deployments")({
  component: DeploymentsPage,
});

export function DeploymentsPage() {
  const { data: session } = authClient.useSession();
  const orgId = session?.session?.activeOrganizationId ?? undefined;
  const queryClient = useQueryClient();
  const [projectId, setProjectId] = useState("");
  const [notice, setNotice] = useState("");

  const deps = useQuery({
    queryKey: ["deployments", orgId, projectId],
    queryFn: () => api.listDeployments(orgId, projectId || null),
    enabled: Boolean(session?.user && orgId),
  });

  const projects = useQuery({
    queryKey: ["projects", orgId],
    queryFn: () => api.listProjects(orgId),
    enabled: Boolean(session?.user && orgId),
  });

  const projectNameById = new Map((projects.data?.items ?? []).map((p) => [p.id, p.name]));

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
        description="Unified release history across connected providers. Filter by project or inspect org-wide releases."
        actions={
          <ProjectFilter
            orgId={orgId}
            value={projectId}
            onChange={setProjectId}
            size="sm"
            className="w-46"
          />
        }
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
          description={
            projectId
              ? "Link a synced service to this project to see its deployments here."
              : "Sync a GitHub or Vercel connection to populate deployment history and commit SHAs."
          }
        />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-sf-line bg-sf-panel">
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-sf-line text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-medium">Commit / ID</th>
                <th className="px-4 py-2.5 font-medium">Message</th>
                <th className="px-4 py-2.5 font-medium">Project</th>
                <th className="px-4 py-2.5 font-medium">Provider</th>
                <th className="px-4 py-2.5 font-medium">Environment</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 font-medium">Started</th>
                <th className="px-4 py-2.5 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sf-line">
              {(deps.data?.items ?? []).map((dep) => (
                <tr key={dep.id} className="hover:bg-sf-hover">
                  <td className="px-4 py-2.5 font-mono text-xs text-accent-ink">
                    {dep.commitSha?.slice(0, 7) ?? dep.externalDeploymentId.slice(0, 8)}
                  </td>
                  <td className="max-w-72 truncate px-4 py-2.5 text-foreground">
                    {dep.commitMessage ?? "—"}
                  </td>
                  <td className="px-4 py-2.5 text-xs text-muted-foreground">
                    {dep.projectId ? (projectNameById.get(dep.projectId) ?? "Linked") : "Org-wide"}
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
                      <Button
                        variant="secondary"
                        size="xs"
                        disabled={proposeRollback.isPending}
                        onClick={() =>
                          proposeRollback.mutate({
                            provider: dep.provider,
                            projectId: String(dep.metadata.projectName ?? dep.serviceId ?? ""),
                            targetDeploymentId: dep.externalDeploymentId,
                          })
                        }
                      >
                        <Undo size={13} aria-hidden />
                        Rollback
                      </Button>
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
