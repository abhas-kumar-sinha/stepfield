import { ArchitectureSection } from "@/components/architecture-section";
import { CapabilitiesSection } from "@/components/capabilities-section";
import { ClosingCtaSection } from "@/components/closing-cta-section";
import { ControlModesSection } from "@/components/control-modes-section";
import { FaqSection } from "@/components/faq-section";
import { HeroSection } from "@/components/hero-section";
import { IntegrationsSection } from "@/components/integrations-section";
import { SiteFooter } from "@/components/site-footer";
import { StackStrip } from "@/components/stack-strip";
import { WorkflowSection } from "@/components/workflow-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StackStrip />
      <CapabilitiesSection />
      <WorkflowSection />
      <IntegrationsSection />
      <ArchitectureSection />
      <ControlModesSection />
      <FaqSection />
      <ClosingCtaSection />
      <SiteFooter />
    </>
  );
}
