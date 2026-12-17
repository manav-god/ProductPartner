import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { basketballManagement } from "@/lib/industries/basketball-management";

const baseMetadata: Metadata = {
  title: { absolute: basketballManagement.metaTitle },
  description: basketballManagement.metaDescription,
  keywords: basketballManagement.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function BasketballManagementPage() {
  return <ConnectedIndustryPage page={basketballManagement} path="/sports-tech/basketball-management-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/basketball-management-software-development", baseMetadata);
}
