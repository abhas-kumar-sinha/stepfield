import type { Metadata } from "next";
import { PlatformView } from "@/components/platform-view";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "How Stepfield unifies your Live Infra Board, Always-On Log Sentinel, Root-Cause Release Graph, and human-gated Remote MCP control without migrating infrastructure.",
};

export default function PlatformPage() {
  return <PlatformView />;
}
