import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { supplyChainVisibility } from "@/lib/industries/supply-chain-visibility";

const baseMetadata: Metadata = {
  title: { absolute: supplyChainVisibility.metaTitle },
  description: supplyChainVisibility.metaDescription,
  keywords: supplyChainVisibility.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function SupplyChainVisibilityPage() {
  return <ConnectedIndustryPage page={supplyChainVisibility} path="/logistics-transportation-technology/supply-chain-visibility-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/logistics-transportation-technology/supply-chain-visibility-software-development", baseMetadata);
}
