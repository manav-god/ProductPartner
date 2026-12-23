import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/soccer-app-development.json";
import { soccerAppDevelopment } from "@/lib/industries/soccer-app-development";

const baseMetadata: Metadata = {
  title: { absolute: soccerAppDevelopment.metaTitle },
  description: soccerAppDevelopment.metaDescription,
  keywords: soccerAppDevelopment.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function SoccerAppDevelopmentPage() {
  return <ConnectedLandingPage content={content} path="/sports-tech/soccer-app-development" faqs={soccerAppDevelopment.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/soccer-app-development", baseMetadata);
}
