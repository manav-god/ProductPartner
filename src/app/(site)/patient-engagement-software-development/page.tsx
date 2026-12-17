import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { patientEngagement } from "@/lib/industries/patient-engagement";

const baseMetadata: Metadata = {
  title: { absolute: patientEngagement.metaTitle },
  description: patientEngagement.metaDescription,
  keywords: patientEngagement.searchKeywords,
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default function PatientEngagementPage() {
  return <ConnectedIndustryPage page={patientEngagement} path="/patient-engagement-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/patient-engagement-software-development", baseMetadata);
}
