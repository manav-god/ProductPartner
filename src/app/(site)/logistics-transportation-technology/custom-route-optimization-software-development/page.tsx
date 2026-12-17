import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { routeOptimization } from "@/lib/industries/route-optimization";

const baseMetadata: Metadata = {
  title: { absolute: routeOptimization.metaTitle },
  description: routeOptimization.metaDescription,
  keywords: routeOptimization.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function RouteOptimizationPage() {
  return <ConnectedIndustryPage page={routeOptimization} path="/logistics-transportation-technology/custom-route-optimization-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/logistics-transportation-technology/custom-route-optimization-software-development", baseMetadata);
}
