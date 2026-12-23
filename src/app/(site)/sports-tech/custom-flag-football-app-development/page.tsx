import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/custom-flag-football-app-development.json";
import { flagFootballAppDevelopment } from "@/lib/industries/flag-football-app-development";

const baseMetadata: Metadata = {
  title: { absolute: flagFootballAppDevelopment.metaTitle },
  description: flagFootballAppDevelopment.metaDescription,
  keywords: flagFootballAppDevelopment.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function CustomFlagFootballAppDevelopmentPage() {
  return <ConnectedLandingPage content={content} path="/sports-tech/custom-flag-football-app-development" faqs={flagFootballAppDevelopment.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/custom-flag-football-app-development", baseMetadata);
}
