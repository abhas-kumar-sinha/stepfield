import type { Metadata } from "next";
import { PricingView } from "@/components/pricing-view";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Early-access pricing for Stepfield—start free on your first stack and scale to always-on sentinel diagnosis, human-approved MCP rollbacks, and isolated team workspaces.",
};

export default function PricingPage() {
  return <PricingView />;
}
