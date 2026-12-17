import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { freightBrokerage } from "@/lib/industries/freight-brokerage";

const baseMetadata: Metadata = {
  title: { absolute: freightBrokerage.metaTitle },
  description: freightBrokerage.metaDescription,
  keywords: freightBrokerage.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function FreightBrokeragePage() {
  return <ConnectedIndustryPage page={freightBrokerage} path="/logistics-transportation-technology/freight-brokerage-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/logistics-transportation-technology/freight-brokerage-software-development", baseMetadata);
}
