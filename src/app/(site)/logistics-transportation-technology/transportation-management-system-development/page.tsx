import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/transportation-management-system-development.json";
import { transportationManagement } from "@/lib/industries/transportation-management";

const baseMetadata: Metadata = {
  title: { absolute: transportationManagement.metaTitle },
  description: transportationManagement.metaDescription,
  keywords: transportationManagement.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function TransportationManagementPage() {
  return <ConnectedLandingPage content={content} path="/logistics-transportation-technology/transportation-management-system-development" faqs={transportationManagement.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/logistics-transportation-technology/transportation-management-system-development", baseMetadata);
}
