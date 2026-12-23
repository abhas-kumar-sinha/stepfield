import type { Metadata } from "next";
import { ChangelogView } from "@/components/changelog-view";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Official Stepfield release history—new features, improvements, integrations, and fixes published starting with v1.0.0.",
};

export default function ChangelogPage() {
  return <ChangelogView />;
}
