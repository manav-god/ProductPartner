import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { healthcareDataAnalytics } from "@/lib/industries/healthcare-data-analytics";

const baseMetadata: Metadata = {
  title: { absolute: healthcareDataAnalytics.metaTitle },
  description: healthcareDataAnalytics.metaDescription,
  keywords: healthcareDataAnalytics.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function HealthcareDataAnalyticsPage() {
  return <ConnectedIndustryPage page={healthcareDataAnalytics} path="/healthcare-technology/healthcare-data-analytics-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/healthcare-technology/healthcare-data-analytics-software-development", baseMetadata);
}
