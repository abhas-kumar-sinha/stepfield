import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { useState } from "react";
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

export const Route = createFileRoute("/approvals")({
  component: ApprovalsPage,
});

function ApprovalsPage() {
  const { data: session } = authClient.useSession();
  const orgId = session?.session?.activeOrganizationId ?? undefined;
  const queryClient = useQueryClient();
  const [message, setMessage] = useState("");

  const approvals = useQuery({
    queryKey: ["approvals", orgId],
    queryFn: () => api.listApprovals(orgId),
    enabled: Boolean(session?.user),
  });

  const decide = useMutation({
    mutationFn: (args: { id: string; decision: "approve" | "reject" }) =>
      api.decideApproval(args.id, { decision: args.decision }, orgId),
    onSuccess: (res) => {
      setMessage(
        res.execution
          ? res.execution.summary
          : `Approval marked ${res.approval.status}.`,
      );
      void queryClient.invalidateQueries({ queryKey: ["approvals"] });
      void queryClient.invalidateQueries({ queryKey: ["overview"] });
      void queryClient.invalidateQueries({ queryKey: ["audit"] });
    },
  });

  return (
    <div>
      <PageHeader
        title="Approval Queue"
        description="Human-in-the-loop gate for every mutating action proposed by AI coding agents or teammates."
      />

      {message ? (
        <div className="mb-4 rounded-xl border border-border bg-card px-4 py-2.5 text-xs text-foreground">
          {message}
        </div>
      ) : null}

      {approvals.isLoading ? (
        <TableSkeleton rows={5} />
      ) : (approvals.data?.items ?? []).length === 0 ? (
        <EmptyState
          title="Queue is empty"
          description="When Claude Code, Codex, Cursor, or a teammate proposes a rollback or env change, it pauses here for named human sign-off."
        />
      ) : (
        <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {(approvals.data?.items ?? []).map((item) => (
            <div key={item.id} className="space-y-3 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusPill status={item.status} />
                    <span className="font-mono text-xs text-accent-ink">{item.action}</span>
                    <span className="text-xs text-muted-foreground">
                      by {item.requestedByActorType} · {formatRelative(item.createdAt)}
                    </span>
                  </div>
                  <h2 className="mt-1.5 text-sm font-medium text-foreground">
                    {item.targetSummary}
                  </h2>
                </div>

                {item.status === "pending" ? (
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      disabled={decide.isPending}
                      onClick={() => decide.mutate({ id: item.id, decision: "reject" })}
                      className={`${secondaryButtonClass} h-8 text-xs`}
                    >
                      <X className="size-3.5" />
                      Reject
                    </button>
                    <button
                      type="button"
                      disabled={decide.isPending}
                      onClick={() => decide.mutate({ id: item.id, decision: "approve" })}
                      className={`${primaryButtonClass} h-8 text-xs`}
                    >
                      <Check className="size-3.5" />
                      Approve & execute
                    </button>
                  </div>
                ) : null}
              </div>

              <pre className="overflow-x-auto rounded-lg border border-border bg-muted/60 p-3 font-mono text-xs text-muted-foreground">
                {JSON.stringify(item.payload, null, 2)}
              </pre>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
