import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { footballManagement } from "@/lib/industries/football-management";

const baseMetadata: Metadata = {
  title: { absolute: footballManagement.metaTitle },
  description: footballManagement.metaDescription,
  keywords: footballManagement.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function FootballManagementPage() {
  return <ConnectedIndustryPage page={footballManagement} path="/sports-tech/football-management" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/football-management", baseMetadata);
}
