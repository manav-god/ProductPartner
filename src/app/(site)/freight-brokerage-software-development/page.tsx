import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { freightBrokerage } from "@/lib/industries/freight-brokerage";

const baseMetadata: Metadata = {
  title: { absolute: freightBrokerage.metaTitle },
  description: freightBrokerage.metaDescription,
  keywords: freightBrokerage.searchKeywords,
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default function FreightBrokeragePage() {
  return <ConnectedIndustryPage page={freightBrokerage} path="/freight-brokerage-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/freight-brokerage-software-development", baseMetadata);
}
