import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { supplyChainVisibility } from "@/lib/industries/supply-chain-visibility";

const baseMetadata: Metadata = {
  title: { absolute: supplyChainVisibility.metaTitle },
  description: supplyChainVisibility.metaDescription,
  keywords: supplyChainVisibility.searchKeywords,
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default function SupplyChainVisibilityPage() {
  return <ConnectedIndustryPage page={supplyChainVisibility} path="/supply-chain-visibility-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/supply-chain-visibility-software-development", baseMetadata);
}
