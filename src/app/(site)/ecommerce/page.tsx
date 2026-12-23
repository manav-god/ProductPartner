import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/ecommerce.json";
import { ecommerceFaqs } from "@/lib/faq-catalog";

const title = "Ecommerce Products, Built to Grow | Product Partner";
const description =
  "We partner with ecommerce founders and businesses to plan, build and scale digital commerce experiences, from custom storefronts to platforms and applications.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ConnectedLandingPage content={content} path="/ecommerce" faqs={ecommerceFaqs} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/ecommerce", baseMetadata);
}
