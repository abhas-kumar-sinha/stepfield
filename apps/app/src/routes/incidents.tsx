import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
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

export const Route = createFileRoute("/incidents")({
  component: IncidentsPage,
});

function IncidentsPage() {
  const { data: session } = authClient.useSession();
  const orgId = session?.session?.activeOrganizationId ?? undefined;
  const queryClient = useQueryClient();

  const incidents = useQuery({
    queryKey: ["incidents", orgId],
    queryFn: () => api.listIncidents(orgId),
    enabled: Boolean(session?.user),
  });

  const updateStatus = useMutation({
    mutationFn: (args: { id: string; status: "open" | "investigating" | "resolved" }) =>
      api.updateIncident(args.id, { status: args.status }, orgId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["incidents"] });
      void queryClient.invalidateQueries({ queryKey: ["overview"] });
    },
  });

  return (
    <div>
      <PageHeader
        title="Incidents"
        description="Sentinel-detected regressions correlated directly with production deployments and commit SHAs."
      />

      {incidents.isLoading ? (
        <TableSkeleton rows={5} />
      ) : (incidents.data?.items ?? []).length === 0 ? (
        <EmptyState
          title="No incidents recorded"
          description="Failed production deployments and sentinel alerts appear here automatically with root-cause commit links."
        />
      ) : (
        <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {(incidents.data?.items ?? []).map((inc) => (
            <div
              key={inc.id}
              className="flex flex-wrap items-start justify-between gap-4 p-4"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusPill status={inc.severity} />
                  <StatusPill status={inc.status} />
                  <span className="font-mono text-xs text-muted-foreground">
                    {formatRelative(inc.detectedAt)}
                  </span>
                </div>
                <h2 className="mt-2 text-sm font-medium text-foreground">{inc.title}</h2>
                <p className="mt-1 max-w-[70ch] text-sm text-muted-foreground">
                  {inc.summary}
                </p>
                {inc.rootCauseCommitSha ? (
                  <p className="mt-2 font-mono text-xs text-accent-ink">
                    Root-cause commit: {inc.rootCauseCommitSha.slice(0, 12)}
                  </p>
                ) : null}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {inc.status !== "investigating" && inc.status !== "resolved" ? (
                  <button
                    type="button"
                    onClick={() =>
                      updateStatus.mutate({ id: inc.id, status: "investigating" })
                    }
                    className={`${secondaryButtonClass} h-8 text-xs`}
                  >
                    Investigate
                  </button>
                ) : null}
                {inc.status !== "resolved" ? (
                  <button
                    type="button"
                    onClick={() =>
                      updateStatus.mutate({ id: inc.id, status: "resolved" })
                    }
                    className={`${secondaryButtonClass} h-8 text-xs`}
                  >
                    Resolve
                  </button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
