import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { mentalHealthApp } from "@/lib/industries/mental-health-app";

const baseMetadata: Metadata = {
  title: { absolute: mentalHealthApp.metaTitle },
  description: mentalHealthApp.metaDescription,
  keywords: mentalHealthApp.searchKeywords,
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default function MentalHealthAppPage() {
  return <ConnectedIndustryPage page={mentalHealthApp} path="/mental-health-app-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/mental-health-app-development", baseMetadata);
}
