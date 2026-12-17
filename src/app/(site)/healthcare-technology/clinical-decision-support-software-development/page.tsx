import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { clinicalDecisionSupport } from "@/lib/industries/clinical-decision-support";

const baseMetadata: Metadata = {
  title: { absolute: clinicalDecisionSupport.metaTitle },
  description: clinicalDecisionSupport.metaDescription,
  keywords: clinicalDecisionSupport.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function ClinicalDecisionSupportPage() {
  return <ConnectedIndustryPage page={clinicalDecisionSupport} path="/healthcare-technology/clinical-decision-support-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/healthcare-technology/clinical-decision-support-software-development", baseMetadata);
}
