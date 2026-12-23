import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/football-management.json";
import { footballManagement } from "@/lib/industries/football-management";

const baseMetadata: Metadata = {
  title: { absolute: footballManagement.metaTitle },
  description: footballManagement.metaDescription,
  keywords: footballManagement.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function FootballManagementPage() {
  return <ConnectedLandingPage content={content} path="/sports-tech/football-management" faqs={footballManagement.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/football-management", baseMetadata);
}
