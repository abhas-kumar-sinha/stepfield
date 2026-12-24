import { GitBranch } from "@stepfield/icons/GitBranch";
import ArrowRight from "reicon-react/icons/ArrowRight";
import Folder from "reicon-react/icons/Folder";
import FolderAdd from "reicon-react/icons/FolderAdd";
import Warning from "reicon-react/icons/Warning";
import { Badge, Button, Card } from "@stepfield/ui";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { CreateProjectDialog } from "~/components/create-project-dialog";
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
import { buildWorkspacePath } from "~/lib/workspace-routes";

export function ProjectsPage() {
  const navigate = useNavigate();
  const { data: session } = authClient.useSession();
  const { data: orgs } = authClient.useListOrganizations();
  const orgId = session?.session?.activeOrganizationId ?? undefined;
  const activeSlug = orgs?.find((o) => o.id === orgId)?.slug ?? "";
  const [createOpen, setCreateOpen] = useState(false);

  const projects = useQuery({
    queryKey: ["projects", orgId],
    queryFn: () => api.listProjects(orgId),
    enabled: Boolean(session?.user && orgId),
  });

  const billing = useQuery({
    queryKey: ["billing", orgId],
    queryFn: () => api.getBilling(orgId),
    enabled: Boolean(session?.user && orgId),
  });

  const items = projects.data?.items ?? [];
  const used = billing.data?.usage.projects.used ?? items.length;
  const limit = billing.data?.usage.projects.limit ?? 2;
  const planName = billing.data?.planName ?? "Starter";
  const atLimit = limit !== null && used >= limit;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Isolated apps and environments inside this organization. Each project tracks its own linked services, deployments, incidents, and logs."
        actions={
          <Button
            variant={atLimit ? "secondary" : "primary"}
            size="md"
            onClick={() => setCreateOpen(true)}
          >
            <FolderAdd size={16} aria-hidden />
            New project
          </Button>
        }
      />

      {billing.data ? (
        <Card padding="compact" className="flex flex-wrap items-center justify-between gap-4 border-sf-line bg-sf-panel">
          <div className="min-w-56 flex-1">
            <QuotaMeter
              compact
              label={`${planName} plan · Active projects`}
              used={used}
              limit={limit}
            />
          </div>
          <Button asChild variant="secondary" size="sm">
            <a href={buildWorkspacePath(activeSlug, "billing")}>
              {atLimit ? "Upgrade for more" : "View plan limits"}
              <ArrowRight size={13} />
            </a>
          </Button>
        </Card>
      ) : null}

      {projects.isLoading ? (
        <TableSkeleton rows={4} />
      ) : items.length === 0 ? (
        <EmptyState
          title="No projects in this workspace yet"
          description="Create your first project to organize synced GitHub/Vercel services and inspect project-level deployments."
          action={
            <Button variant="primary" size="md" onClick={() => setCreateOpen(true)}>
              <FolderAdd size={16} aria-hidden />
              Create first project
            </Button>
          }
        />
      ) : (
        <div className="grid gap-3.5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((proj) => {
            const openInc = proj.counts?.openIncidents ?? 0;
            const depCount = proj.counts?.deployments ?? 0;
            const svcCount = proj.counts?.services ?? 0;
            return (
              <a
                key={proj.id}
                href={buildWorkspacePath(activeSlug, `projects/${proj.slug}`)}
                className="group flex flex-col justify-between rounded-2xl border border-sf-line bg-sf-panel p-5 transition-colors hover:border-sf-line-strong hover:bg-sf-panel-hover"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-sf-line-strong bg-sf-chip text-foreground">
                        <Folder size={17} aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <h2 className="truncate text-[14px] font-medium text-foreground">
                          {proj.name}
                        </h2>
                        <p className="truncate font-mono text-xs text-muted-foreground">
                          {proj.slug}
                        </p>
                      </div>
                    </div>
                    <Badge variant="neutral" size="sm">
                      {proj.environment}
                    </Badge>
                  </div>

                  {proj.description ? (
                    <p className="mt-3 line-clamp-2 text-xs/relaxed text-muted-foreground">
                      {proj.description}
                    </p>
                  ) : null}

                  {proj.repoFullName ? (
                    <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                      <GitBranch size={13} aria-hidden />
                      <span className="truncate">{proj.repoFullName}</span>
                    </p>
                  ) : null}
                </div>

                <div className="mt-5 space-y-3 border-t border-sf-line pt-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    {proj.latestDeploymentStatus ? (
                      <StatusPill status={proj.latestDeploymentStatus} />
                    ) : (
                      <span className="text-muted-foreground">No deployments yet</span>
                    )}
                    <span className="font-mono tabular-nums text-muted-foreground">
                      {formatRelative(proj.latestDeploymentAt)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-3 font-mono tabular-nums">
                      <span>{svcCount} svc</span>
                      <span>{depCount} dep</span>
                      {openInc > 0 ? (
                        <span className="inline-flex items-center gap-1 text-accent-ink">
                          <Warning size={13} weight="Filled" aria-hidden />
                          {openInc}
                        </span>
                      ) : null}
                    </div>
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      )}

      {orgId ? (
        <CreateProjectDialog
          open={createOpen}
          onOpenChange={setCreateOpen}
          orgId={orgId}
          orgSlug={activeSlug}
          onCreated={(slug) =>
            void navigate({ href: buildWorkspacePath(activeSlug, `projects/${slug}`) })
          }
        />
      ) : null}
    </div>
  );
}
