import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/custom-tennis-app-development.json";
import { tennisAppDevelopment } from "@/lib/industries/tennis-app-development";

const baseMetadata: Metadata = {
  title: { absolute: tennisAppDevelopment.metaTitle },
  description: tennisAppDevelopment.metaDescription,
  keywords: tennisAppDevelopment.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function CustomTennisAppDevelopmentPage() {
  return <ConnectedLandingPage content={content} path="/sports-tech/custom-tennis-app-development" faqs={tennisAppDevelopment.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/custom-tennis-app-development", baseMetadata);
}
