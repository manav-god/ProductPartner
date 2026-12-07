import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { fleetManagement } from "@/lib/industries/fleet-management";

const baseMetadata: Metadata = {
  title: { absolute: fleetManagement.metaTitle },
  description: fleetManagement.metaDescription,
  keywords: fleetManagement.searchKeywords,
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default function FleetManagementPage() {
  return <ConnectedIndustryPage page={fleetManagement} path="/custom-fleet-management-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/custom-fleet-management-software-development", baseMetadata);
}
