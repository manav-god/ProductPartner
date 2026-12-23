import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/patient-engagement-software-development.json";
import { patientEngagement } from "@/lib/industries/patient-engagement";

const baseMetadata: Metadata = {
  title: { absolute: patientEngagement.metaTitle },
  description: patientEngagement.metaDescription,
  keywords: patientEngagement.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function PatientEngagementPage() {
  return <ConnectedLandingPage content={content} path="/healthcare-technology/patient-engagement-software-development" faqs={patientEngagement.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/healthcare-technology/patient-engagement-software-development", baseMetadata);
}
