import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/healthcare-data-analytics-software-development.json";
import { healthcareDataAnalytics } from "@/lib/industries/healthcare-data-analytics";

const baseMetadata: Metadata = {
  title: { absolute: healthcareDataAnalytics.metaTitle },
  description: healthcareDataAnalytics.metaDescription,
  keywords: healthcareDataAnalytics.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function HealthcareDataAnalyticsPage() {
  return <ConnectedLandingPage content={content} path="/healthcare-technology/healthcare-data-analytics-software-development" faqs={healthcareDataAnalytics.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/healthcare-technology/healthcare-data-analytics-software-development", baseMetadata);
}
