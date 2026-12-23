import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/healthcare-technology.json";
import { healthcareTechFaqs } from "@/lib/faq-catalog";

const title = "Healthcare Technology Solutions | Product Partner";
const description =
  "Custom healthcare software for billing, interoperability, patient engagement and clinical operations. Product Partner builds practical digital health products.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ConnectedLandingPage content={content} path="/healthcare-technology" faqs={healthcareTechFaqs} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/healthcare-technology", baseMetadata);
}
