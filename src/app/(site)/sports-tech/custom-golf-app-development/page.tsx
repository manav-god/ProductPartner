import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/custom-golf-app-development.json";
import { golfAppDevelopment } from "@/lib/industries/golf-app-development";

const baseMetadata: Metadata = {
  title: { absolute: golfAppDevelopment.metaTitle },
  description: golfAppDevelopment.metaDescription,
  keywords: golfAppDevelopment.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function CustomGolfAppDevelopmentPage() {
  return <ConnectedLandingPage content={content} path="/sports-tech/custom-golf-app-development" faqs={golfAppDevelopment.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/custom-golf-app-development", baseMetadata);
}
