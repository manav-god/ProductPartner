import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { laboratoryManagement } from "@/lib/industries/laboratory-management";

const baseMetadata: Metadata = {
  title: { absolute: laboratoryManagement.metaTitle },
  description: laboratoryManagement.metaDescription,
  keywords: laboratoryManagement.searchKeywords,
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default function LaboratoryManagementPage() {
  return <ConnectedIndustryPage page={laboratoryManagement} path="/laboratory-management-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/laboratory-management-software-development", baseMetadata);
}
