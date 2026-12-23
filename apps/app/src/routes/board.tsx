import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
  type Edge,
  type Node,
} from "@xyflow/react";
import { useMemo } from "react";
import {
  EmptyState,
  PageHeader,
  TableSkeleton,
  primaryButtonClass,
} from "~/components/ui";
import { api } from "~/lib/api";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/board")({
  component: BoardPage,
});

function BoardPage() {
  const { data: session } = authClient.useSession();
  const orgId = session?.session?.activeOrganizationId ?? undefined;

  const topology = useQuery({
    queryKey: ["topology", orgId],
    queryFn: () => api.getTopology(orgId),
    enabled: Boolean(session?.user),
  });

  const { nodes, edges } = useMemo(() => {
    const rawNodes = topology.data?.nodes ?? [];
    const rawEdges = topology.data?.edges ?? [];

    const laneX: Record<string, number> = {
      repo: 60,
      dns: 60,
      frontend: 360,
      api: 660,
      worker: 660,
      database: 960,
      cache: 960,
      queue: 960,
      observability: 960,
    };
    const laneCount = new Map<string, number>();

    const rfNodes: Node[] = rawNodes.map((n) => {
      const idx = laneCount.get(n.kind) ?? 0;
      laneCount.set(n.kind, idx + 1);
      const borderColor =
        n.status === "healthy"
          ? "#00bb7f"
          : n.status === "down"
            ? "#ff7d42"
            : n.status === "degraded"
              ? "#f5b942"
              : "#272725";
      return {
        id: n.id,
        position: { x: laneX[n.kind] ?? 360, y: 60 + idx * 116 },
        data: {
          label: (
            <div className="min-w-44 text-left">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs font-medium text-[#f6f5f2]">
                  {n.label}
                </span>
                <span
                  className="size-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: borderColor }}
                />
              </div>
              <div className="mt-1 flex items-center justify-between font-mono text-xs text-[#a4a29c]">
                <span>{n.provider}</span>
                <span>{n.latestCommitSha ?? n.kind}</span>
              </div>
            </div>
          ),
        },
        style: {
          background: "#1d1d1b",
          color: "#f6f5f2",
          border: `1px solid ${borderColor === "#272725" ? "#272725" : `${borderColor}55`}`,
          borderRadius: 12,
          padding: 12,
          width: 210,
        },
      };
    });

    const rfEdges: Edge[] = rawEdges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      label: e.label,
      animated: true,
      style: { stroke: "#ff7d42", strokeWidth: 1.5 },
      labelStyle: { fill: "#a4a29c", fontSize: 11 },
    }));

    return { nodes: rfNodes, edges: rfEdges };
  }, [topology.data]);

  return (
    <div>
      <PageHeader
        title="Live Infra Board"
        description="Interactive topology linking synced repositories, hosts, and DNS zones without migration."
      />

      {topology.isLoading ? (
        <TableSkeleton rows={6} />
      ) : nodes.length === 0 ? (
        <EmptyState
          title="No services mapped yet"
          description="Connect GitHub, Vercel, or Cloudflare DNS to populate your live release topology."
          action={
            <Link to="/connections" className={primaryButtonClass}>
              Connect provider
            </Link>
          }
        />
      ) : (
        <div className="h-[calc(100dvh-13rem)] min-h-115 overflow-hidden rounded-2xl border border-border bg-[#0f0f0e]">
          <ReactFlow nodes={nodes} edges={edges} fitView>
            <Background
              variant={BackgroundVariant.Dots}
              gap={22}
              size={1}
              color="#272725"
            />
            <Controls showInteractive={false} />
          </ReactFlow>
        </div>
      )}
    </div>
  );
}
