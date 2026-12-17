import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { lastMileDelivery } from "@/lib/industries/last-mile-delivery";

const baseMetadata: Metadata = {
  title: { absolute: lastMileDelivery.metaTitle },
  description: lastMileDelivery.metaDescription,
  keywords: lastMileDelivery.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function LastMileDeliveryPage() {
  return <ConnectedIndustryPage page={lastMileDelivery} path="/logistics-transportation-technology/last-mile-delivery-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/logistics-transportation-technology/last-mile-delivery-software-development", baseMetadata);
}
