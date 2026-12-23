import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/athlete-management-system.json";
import { athleteManagementFaqs } from "@/lib/faq-catalog";

const title = "Custom Athlete Management System for Modern Sports Organizations | Product Partner";
const description =
  "Product Partner builds custom athlete management systems that help sports organizations bring athlete data, training activities, performance information and development workflows into one connected digital platform.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ConnectedLandingPage content={content} path="/sports-tech/athlete-management-system" faqs={athleteManagementFaqs} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/athlete-management-system", baseMetadata);
}
