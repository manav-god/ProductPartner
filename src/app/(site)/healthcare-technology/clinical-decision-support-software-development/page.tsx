import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/clinical-decision-support-software-development.json";
import { clinicalDecisionSupport } from "@/lib/industries/clinical-decision-support";

const baseMetadata: Metadata = {
  title: { absolute: clinicalDecisionSupport.metaTitle },
  description: clinicalDecisionSupport.metaDescription,
  keywords: clinicalDecisionSupport.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function ClinicalDecisionSupportPage() {
  return <ConnectedLandingPage content={content} path="/healthcare-technology/clinical-decision-support-software-development" faqs={clinicalDecisionSupport.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/healthcare-technology/clinical-decision-support-software-development", baseMetadata);
}
