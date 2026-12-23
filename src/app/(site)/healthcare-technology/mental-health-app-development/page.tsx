import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/mental-health-app-development.json";
import { mentalHealthApp } from "@/lib/industries/mental-health-app";

const baseMetadata: Metadata = {
  title: { absolute: mentalHealthApp.metaTitle },
  description: mentalHealthApp.metaDescription,
  keywords: mentalHealthApp.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function MentalHealthAppPage() {
  return <ConnectedLandingPage content={content} path="/healthcare-technology/mental-health-app-development" faqs={mentalHealthApp.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/healthcare-technology/mental-health-app-development", baseMetadata);
}
