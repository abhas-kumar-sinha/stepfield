import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { EmptyState, PageHeader, TableSkeleton } from "~/components/ui";
import { api } from "~/lib/api";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/spend")({
  component: SpendPage,
});

export function SpendPage() {
  const { data: session } = authClient.useSession();
  const orgId = session?.session?.activeOrganizationId ?? undefined;

  const spend = useQuery({
    queryKey: ["spend", orgId],
    queryFn: () => api.listSpend(orgId),
    enabled: Boolean(session?.user),
  });

  const rows = spend.data?.items ?? [];
  const totalUsd = rows.reduce((sum, r) => sum + r.amountCents, 0) / 100;
  const chartData = rows.map((r) => ({
    provider: r.provider,
    usd: Number((r.amountCents / 100).toFixed(2)),
  }));

  return (
    <div>
      <PageHeader
        title="Spend & Scaling"
        description="Cross-provider billing snapshots ingested from connected infrastructure accounts."
      />

      {spend.isLoading ? (
        <TableSkeleton rows={5} />
      ) : rows.length === 0 ? (
        <EmptyState
          title="No spend snapshots ingested yet"
          description="Stepfield records real billing totals once providers with billing-read scopes report metering snapshots."
        />
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-sf-line bg-sf-panel p-5">
            <p className="text-xs text-muted-foreground">Recorded total (current window)</p>
            <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-foreground">
              ${totalUsd.toFixed(2)}
            </p>
            <div className="mt-6 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid stroke="#272725" vertical={false} />
                  <XAxis dataKey="provider" stroke="#a4a29c" fontSize={12} />
                  <YAxis stroke="#a4a29c" fontSize={12} tickFormatter={(v) => `$${v}`} />
                  <Tooltip
                    contentStyle={{
                      background: "#1d1d1b",
                      border: "1px solid #272725",
                      borderRadius: 10,
                      color: "#f6f5f2",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="usd" fill="#ff7d42" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
