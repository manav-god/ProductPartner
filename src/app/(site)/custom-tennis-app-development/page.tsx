import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { tennisAppDevelopment } from "@/lib/industries/tennis-app-development";

const baseMetadata: Metadata = {
  title: { absolute: tennisAppDevelopment.metaTitle },
  description: tennisAppDevelopment.metaDescription,
  keywords: tennisAppDevelopment.searchKeywords,
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default function CustomTennisAppDevelopmentPage() {
  return <ConnectedIndustryPage page={tennisAppDevelopment} path="/custom-tennis-app-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/custom-tennis-app-development", baseMetadata);
}
