import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { lastMileDelivery } from "@/lib/industries/last-mile-delivery";

const baseMetadata: Metadata = {
  title: { absolute: lastMileDelivery.metaTitle },
  description: lastMileDelivery.metaDescription,
  keywords: lastMileDelivery.searchKeywords,
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default function LastMileDeliveryPage() {
  return <ConnectedIndustryPage page={lastMileDelivery} path="/last-mile-delivery-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/last-mile-delivery-software-development", baseMetadata);
}
