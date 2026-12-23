import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/custom-route-optimization-software-development.json";
import { routeOptimization } from "@/lib/industries/route-optimization";

const baseMetadata: Metadata = {
  title: { absolute: routeOptimization.metaTitle },
  description: routeOptimization.metaDescription,
  keywords: routeOptimization.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function RouteOptimizationPage() {
  return <ConnectedLandingPage content={content} path="/logistics-transportation-technology/custom-route-optimization-software-development" faqs={routeOptimization.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/logistics-transportation-technology/custom-route-optimization-software-development", baseMetadata);
}
