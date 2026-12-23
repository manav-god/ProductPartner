import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/supply-chain-visibility-software-development.json";
import { supplyChainVisibility } from "@/lib/industries/supply-chain-visibility";

const baseMetadata: Metadata = {
  title: { absolute: supplyChainVisibility.metaTitle },
  description: supplyChainVisibility.metaDescription,
  keywords: supplyChainVisibility.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function SupplyChainVisibilityPage() {
  return <ConnectedLandingPage content={content} path="/logistics-transportation-technology/supply-chain-visibility-software-development" faqs={supplyChainVisibility.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/logistics-transportation-technology/supply-chain-visibility-software-development", baseMetadata);
}
