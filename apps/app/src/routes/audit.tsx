import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import {
  EmptyState,
  PageHeader,
  TableSkeleton,
  formatRelative,
} from "~/components/ui";
import { api } from "~/lib/api";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/audit")({
  component: AuditPage,
});

export function AuditPage() {
  const { data: session } = authClient.useSession();
  const orgId = session?.session?.activeOrganizationId ?? undefined;

  const audit = useQuery({
    queryKey: ["audit", orgId],
    queryFn: () => api.listAuditEvents(orgId),
    enabled: Boolean(session?.user),
  });

  return (
    <div>
      <PageHeader
        title="Audit Trail"
        description="Append-only record of workspace auth events, provider mutations, MCP tool invocations, and human approvals."
      />

      {audit.isLoading ? (
        <TableSkeleton rows={8} />
      ) : (audit.data?.items ?? []).length === 0 ? (
        <EmptyState
          title="No audit events yet"
          description="Actions taken by teammates, API keys, and AI agents appear here permanently."
        />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-sf-line bg-sf-panel">
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-sf-line text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-medium">Action</th>
                <th className="px-4 py-2.5 font-medium">Actor</th>
                <th className="px-4 py-2.5 font-medium">Resource</th>
                <th className="px-4 py-2.5 text-right font-medium">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sf-line">
              {(audit.data?.items ?? []).map((ev) => (
                <tr key={ev.id} className="hover:bg-sf-hover">
                  <td className="px-4 py-2.5 font-mono text-xs text-foreground">
                    {ev.action}
                  </td>
                  <td className="px-4 py-2.5 text-xs text-muted-foreground">
                    {ev.actorType}
                    {ev.actorId ? ` · ${ev.actorId.slice(0, 8)}` : ""}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">
                    {ev.resourceType}
                    {ev.resourceId ? `/${ev.resourceId.slice(0, 8)}` : ""}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono text-xs tabular-nums text-muted-foreground">
                    {formatRelative(ev.createdAt)}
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
