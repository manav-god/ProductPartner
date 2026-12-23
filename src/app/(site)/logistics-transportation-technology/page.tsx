import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/logistics-transportation-technology.json";
import { logisticsTechFaqs } from "@/lib/faq-catalog";

const title = "Logistics & Transportation Technology Solutions | Product Partner";
const description =
  "Custom logistics software for transportation, freight, fleet and delivery operations. Product Partner builds practical supply chain platforms.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ConnectedLandingPage content={content} path="/logistics-transportation-technology" faqs={logisticsTechFaqs} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/logistics-transportation-technology", baseMetadata);
}
