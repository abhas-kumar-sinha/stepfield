import type { Metadata } from "next";
import { McpView } from "@/components/mcp-view";

export const metadata: Metadata = {
  title: "Remote MCP",
  description:
    "Scoped production telemetry, dry-run rollbacks, and human approval gates over Stepfield Remote MCP for Claude Code, Codex, and Cursor.",
};

export default function McpPage() {
  return <McpView />;
}
