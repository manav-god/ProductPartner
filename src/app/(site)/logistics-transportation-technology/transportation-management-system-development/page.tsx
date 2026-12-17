import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { transportationManagement } from "@/lib/industries/transportation-management";

const baseMetadata: Metadata = {
  title: { absolute: transportationManagement.metaTitle },
  description: transportationManagement.metaDescription,
  keywords: transportationManagement.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function TransportationManagementPage() {
  return <ConnectedIndustryPage page={transportationManagement} path="/logistics-transportation-technology/transportation-management-system-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/logistics-transportation-technology/transportation-management-system-development", baseMetadata);
}
