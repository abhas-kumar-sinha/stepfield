import Folder from "reicon-react/icons/Folder";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@stepfield/ui/select";
import { useQuery } from "@tanstack/react-query";
import { api } from "~/lib/api";

export const ALL_PROJECTS_VALUE = "__all__";

export function ProjectFilter({
  orgId,
  value,
  onChange,
  size = "sm",
  className = "w-44",
}: {
  orgId: string | undefined;
  value: string;
  onChange: (nextProjectId: string) => void;
  size?: "xs" | "sm" | "md";
  className?: string;
}) {
  const projects = useQuery({
    queryKey: ["projects", orgId],
    queryFn: () => api.listProjects(orgId),
    enabled: Boolean(orgId),
  });

  const items = projects.data?.items ?? [];

  return (
    <div className={className}>
      <Select
        value={value || ALL_PROJECTS_VALUE}
        onValueChange={(next) => onChange(next === ALL_PROJECTS_VALUE ? "" : next)}
      >
        <SelectTrigger aria-label="Filter by project" size={size}>
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <Folder size={14} className="shrink-0 text-muted-foreground" aria-hidden />
            <SelectValue placeholder="All projects" />
          </span>
        </SelectTrigger>
        <SelectContent align="end" className="min-w-52">
          <SelectItem value={ALL_PROJECTS_VALUE} description="All org resources">
            All projects
          </SelectItem>
          {items.map((p) => (
            <SelectItem key={p.id} value={p.id} description={p.environment}>
              {p.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
