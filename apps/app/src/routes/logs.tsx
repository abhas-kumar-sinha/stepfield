import { Input } from "@stepfield/ui";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useMemo, useRef, useState } from "react";
import { ProjectFilter } from "~/components/project-filter";
import {
  EmptyState,
  PageHeader,
  StatusPill,
  TableSkeleton,
} from "~/components/ui";
import { api } from "~/lib/api";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/logs")({
  component: LogsPage,
});

export function LogsPage() {
  const { data: session } = authClient.useSession();
  const orgId = session?.session?.activeOrganizationId ?? undefined;
  const [filter, setFilter] = useState("");
  const [projectId, setProjectId] = useState("");
  const [level, setLevel] = useState<"all" | "info" | "warn" | "error">("all");
  const parentRef = useRef<HTMLDivElement>(null);

  const logs = useQuery({
    queryKey: ["logs", orgId, projectId],
    queryFn: () => api.listLogs(orgId, projectId || null),
    enabled: Boolean(session?.user && orgId),
  });

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return (logs.data?.items ?? []).filter((entry) => {
      if (level !== "all" && entry.level !== level) return false;
      if (!q) return true;
      return (
        entry.message.toLowerCase().includes(q) ||
        entry.serviceName.toLowerCase().includes(q) ||
        entry.provider.toLowerCase().includes(q)
      );
    });
  }, [logs.data?.items, filter, level]);

  const rowVirtualizer = useVirtualizer({
    count: filtered.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 40,
    overscan: 12,
  });

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <PageHeader
        title="Live Logs"
        description="Redacted log events fetched live from connected providers without permanently duplicating raw customer logs."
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

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="min-w-56 flex-1">
          <Input
            size="sm"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter logs by message, service, or provider…"
          />
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-sf-line bg-background p-0.5">
          {(["all", "info", "warn", "error"] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevel(lvl)}
              className={`h-7 cursor-pointer rounded-md px-2.5 text-xs font-medium capitalize transition-colors ${
                level === lvl
                  ? "bg-sf-elevated text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {logs.isLoading ? (
        <TableSkeleton rows={10} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No log entries matched"
          description="Connect an active GitHub or Vercel account with workflow runs or deployments to inspect live redacted logs."
        />
      ) : (
        <div
          ref={parentRef}
          className="min-h-80 flex-1 overflow-auto rounded-2xl border border-sf-line bg-sf-inset"
        >
          <div
            style={{
              height: `${rowVirtualizer.getTotalSize()}px`,
              position: "relative",
              width: "100%",
            }}
          >
            {rowVirtualizer.getVirtualItems().map((vRow) => {
              const entry = filtered[vRow.index]!;
              return (
                <div
                  key={entry.id}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: `${vRow.size}px`,
                    transform: `translateY(${vRow.start}px)`,
                  }}
                  className="flex items-center gap-3 border-b border-sf-line px-3 font-mono text-xs"
                >
                  <span className="shrink-0 tabular-nums text-muted-foreground">
                    {new Date(entry.timestamp).toLocaleTimeString()}
                  </span>
                  <StatusPill
                    status={entry.level === "error" ? "error" : entry.level === "warn" ? "warning" : "ok"}
                    label={entry.level}
                  />
                  <span className="shrink-0 text-accent-ink">{entry.provider}</span>
                  <span className="min-w-0 truncate text-foreground">
                    {entry.message}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
