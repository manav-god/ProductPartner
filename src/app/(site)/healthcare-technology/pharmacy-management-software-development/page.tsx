import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/pharmacy-management-software-development.json";
import { pharmacyManagement } from "@/lib/industries/pharmacy-management";

const baseMetadata: Metadata = {
  title: { absolute: pharmacyManagement.metaTitle },
  description: pharmacyManagement.metaDescription,
  keywords: pharmacyManagement.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function PharmacyManagementPage() {
  return <ConnectedLandingPage content={content} path="/healthcare-technology/pharmacy-management-software-development" faqs={pharmacyManagement.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/healthcare-technology/pharmacy-management-software-development", baseMetadata);
}
