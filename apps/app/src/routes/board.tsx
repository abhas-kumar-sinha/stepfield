import { Button } from "@stepfield/ui";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
  type Edge,
  type Node,
} from "@xyflow/react";
import { useMemo, useState } from "react";
import { ProjectFilter } from "~/components/project-filter";
import { EmptyState, PageHeader, TableSkeleton } from "~/components/ui";
import { api } from "~/lib/api";
import { authClient } from "~/lib/auth-client";
import { buildWorkspacePath } from "~/lib/workspace-routes";

export const Route = createFileRoute("/board")({
  component: BoardPage,
});

export function BoardPage() {
  const { data: session } = authClient.useSession();
  const { data: orgs } = authClient.useListOrganizations();
  const orgId = session?.session?.activeOrganizationId ?? undefined;
  const activeSlug = orgs?.find((o) => o.id === orgId)?.slug ?? "";
  const [projectId, setProjectId] = useState("");

  const topology = useQuery({
    queryKey: ["topology", orgId, projectId],
    queryFn: () => api.getTopology(orgId, projectId || null),
    enabled: Boolean(session?.user && orgId),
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
    <div className="flex min-h-0 flex-1 flex-col">
      <PageHeader
        title="Live Infra Board"
        description="Interactive topology linking synced repositories, hosts, and DNS zones without migration."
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

      {topology.isLoading ? (
        <TableSkeleton rows={6} />
      ) : nodes.length === 0 ? (
        <EmptyState
          title="No services mapped yet"
          description={
            projectId
              ? "Link synced services to this project to map its release topology."
              : "Connect GitHub, Vercel, or Cloudflare DNS to populate your live release topology."
          }
          action={
            <Button asChild variant="primary" size="md">
              <a
                href={
                  activeSlug
                    ? buildWorkspacePath(activeSlug, "connections")
                    : "/connections"
                }
              >
                Connect provider
              </a>
            </Button>
          }
        />
      ) : (
        <div className="min-h-110 flex-1 overflow-hidden rounded-2xl border border-sf-line bg-sf-inset">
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
