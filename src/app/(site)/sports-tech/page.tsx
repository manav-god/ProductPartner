import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/sports-tech.json";
import { sportsTechFaqs } from "@/lib/faq-catalog";

const title = "Sports Tech Solutions for Every Sport | Product Partner";
const description =
  "Custom sports technology for leagues, clubs, teams and tournament organizers. Product Partner builds management platforms, apps and competition systems.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ConnectedLandingPage content={content} path="/sports-tech" faqs={sportsTechFaqs} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech", baseMetadata);
}
