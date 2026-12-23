import type { Metadata } from "next";
import { ContactView } from "@/components/contact-view";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach the Stepfield team about stack setup, integrations, Cloudflare DNS scoping, and Remote MCP policies.",
};

export default function ContactPage() {
  return <ContactView />;
}
