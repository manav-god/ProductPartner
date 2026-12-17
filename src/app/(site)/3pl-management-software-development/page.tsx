import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { threePlManagement } from "@/lib/industries/3pl-management";

const baseMetadata: Metadata = {
  title: { absolute: threePlManagement.metaTitle },
  description: threePlManagement.metaDescription,
  keywords: threePlManagement.searchKeywords,
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default function ThreePlManagementPage() {
  return <ConnectedIndustryPage page={threePlManagement} path="/3pl-management-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/3pl-management-software-development", baseMetadata);
}
