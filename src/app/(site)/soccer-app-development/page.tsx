import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { soccerAppDevelopment } from "@/lib/industries/soccer-app-development";

const baseMetadata: Metadata = {
  title: { absolute: soccerAppDevelopment.metaTitle },
  description: soccerAppDevelopment.metaDescription,
  keywords: soccerAppDevelopment.searchKeywords,
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default function SoccerAppDevelopmentPage() {
  return <ConnectedIndustryPage page={soccerAppDevelopment} path="/soccer-app-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/soccer-app-development", baseMetadata);
}
