import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { pharmacyManagement } from "@/lib/industries/pharmacy-management";

const baseMetadata: Metadata = {
  title: { absolute: pharmacyManagement.metaTitle },
  description: pharmacyManagement.metaDescription,
  keywords: pharmacyManagement.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function PharmacyManagementPage() {
  return <ConnectedIndustryPage page={pharmacyManagement} path="/healthcare-technology/pharmacy-management-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/healthcare-technology/pharmacy-management-software-development", baseMetadata);
}
