import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/custom-logistics-software-development.json";
import { logisticsSoftware } from "@/lib/industries/logistics-software";

const baseMetadata: Metadata = {
  title: { absolute: logisticsSoftware.metaTitle },
  description: logisticsSoftware.metaDescription,
  keywords: logisticsSoftware.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function CustomLogisticsSoftwarePage() {
  return <ConnectedLandingPage content={content} path="/logistics-transportation-technology/custom-logistics-software-development" faqs={logisticsSoftware.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/logistics-transportation-technology/custom-logistics-software-development", baseMetadata);
}
