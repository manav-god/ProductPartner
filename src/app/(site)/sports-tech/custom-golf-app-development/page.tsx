import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { golfAppDevelopment } from "@/lib/industries/golf-app-development";

const baseMetadata: Metadata = {
  title: { absolute: golfAppDevelopment.metaTitle },
  description: golfAppDevelopment.metaDescription,
  keywords: golfAppDevelopment.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function CustomGolfAppDevelopmentPage() {
  return <ConnectedIndustryPage page={golfAppDevelopment} path="/sports-tech/custom-golf-app-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/custom-golf-app-development", baseMetadata);
}
