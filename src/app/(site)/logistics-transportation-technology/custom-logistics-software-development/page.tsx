import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { logisticsSoftware } from "@/lib/industries/logistics-software";

const baseMetadata: Metadata = {
  title: { absolute: logisticsSoftware.metaTitle },
  description: logisticsSoftware.metaDescription,
  keywords: logisticsSoftware.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function CustomLogisticsSoftwarePage() {
  return <ConnectedIndustryPage page={logisticsSoftware} path="/logistics-transportation-technology/custom-logistics-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/logistics-transportation-technology/custom-logistics-software-development", baseMetadata);
}
