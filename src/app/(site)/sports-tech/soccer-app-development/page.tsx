import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { soccerAppDevelopment } from "@/lib/industries/soccer-app-development";

const baseMetadata: Metadata = {
  title: { absolute: soccerAppDevelopment.metaTitle },
  description: soccerAppDevelopment.metaDescription,
  keywords: soccerAppDevelopment.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function SoccerAppDevelopmentPage() {
  return <ConnectedIndustryPage page={soccerAppDevelopment} path="/sports-tech/soccer-app-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/soccer-app-development", baseMetadata);
}
