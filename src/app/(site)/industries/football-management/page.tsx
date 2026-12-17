import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { footballManagement } from "@/lib/industries/football-management";

const baseMetadata: Metadata = {
  title: { absolute: footballManagement.metaTitle },
  description: footballManagement.metaDescription,
  keywords: footballManagement.searchKeywords,
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default function FootballManagementPage() {
  return <ConnectedIndustryPage page={footballManagement} path="/industries/football-management" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/industries/football-management", baseMetadata);
}
