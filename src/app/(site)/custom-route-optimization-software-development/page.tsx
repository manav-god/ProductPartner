import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { routeOptimization } from "@/lib/industries/route-optimization";

const baseMetadata: Metadata = {
  title: { absolute: routeOptimization.metaTitle },
  description: routeOptimization.metaDescription,
  keywords: routeOptimization.searchKeywords,
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default function RouteOptimizationPage() {
  return <ConnectedIndustryPage page={routeOptimization} path="/custom-route-optimization-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/custom-route-optimization-software-development", baseMetadata);
}
