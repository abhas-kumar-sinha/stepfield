import { useNavigate } from "@tanstack/react-router";
import { Command } from "cmdk";
import {
  Activity,
  AlertTriangle,
  Bot,
  Coins,
  FileText,
  GitBranch,
  History,
  LayoutGrid,
  Plug,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { useEffect } from "react";

const NAV_COMMANDS = [
  { to: "/", label: "Overview", icon: LayoutGrid },
  { to: "/board", label: "Live Infra Board", icon: GitBranch },
  { to: "/deployments", label: "Deployments", icon: Activity },
  { to: "/incidents", label: "Incidents", icon: AlertTriangle },
  { to: "/logs", label: "Live Logs", icon: FileText },
  { to: "/spend", label: "Spend & Scaling", icon: Coins },
  { to: "/connections", label: "Connections", icon: Plug },
  { to: "/approvals", label: "Approval Queue", icon: ShieldCheck },
  { to: "/mcp", label: "Remote MCP & Policies", icon: Bot },
  { to: "/audit", label: "Audit Trail", icon: History },
  { to: "/settings", label: "Settings & Security", icon: Settings },
] as const;

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}) {
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[16vh] backdrop-blur-xs"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Command Menu" className="w-full">
          <Command.Input
            autoFocus
            placeholder="Jump to workspace view…"
            className="h-12 w-full border-b border-border bg-transparent px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="px-3 py-6 text-center text-sm text-muted-foreground">
              No matching views.
            </Command.Empty>
            <Command.Group heading="Workspace" className="text-xs text-muted-foreground">
              {NAV_COMMANDS.map((item) => {
                const Icon = item.icon;
                return (
                  <Command.Item
                    key={item.to}
                    value={item.label}
                    onSelect={() => {
                      void navigate({ to: item.to });
                      onOpenChange(false);
                    }}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground aria-selected:bg-surface aria-selected:text-foreground"
                  >
                    <Icon className="size-4 text-muted-foreground" strokeWidth={1.65} />
                    <span>{item.label}</span>
                  </Command.Item>
                );
              })}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
