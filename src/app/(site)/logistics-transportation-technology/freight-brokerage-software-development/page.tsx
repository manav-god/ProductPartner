import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/freight-brokerage-software-development.json";
import { freightBrokerage } from "@/lib/industries/freight-brokerage";

const baseMetadata: Metadata = {
  title: { absolute: freightBrokerage.metaTitle },
  description: freightBrokerage.metaDescription,
  keywords: freightBrokerage.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function FreightBrokeragePage() {
  return <ConnectedLandingPage content={content} path="/logistics-transportation-technology/freight-brokerage-software-development" faqs={freightBrokerage.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/logistics-transportation-technology/freight-brokerage-software-development", baseMetadata);
}
