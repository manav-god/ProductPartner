import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/custom-fleet-management-software-development.json";
import { fleetManagement } from "@/lib/industries/fleet-management";

const baseMetadata: Metadata = {
  title: { absolute: fleetManagement.metaTitle },
  description: fleetManagement.metaDescription,
  keywords: fleetManagement.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function FleetManagementPage() {
  return <ConnectedLandingPage content={content} path="/logistics-transportation-technology/custom-fleet-management-software-development" faqs={fleetManagement.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/logistics-transportation-technology/custom-fleet-management-software-development", baseMetadata);
}
