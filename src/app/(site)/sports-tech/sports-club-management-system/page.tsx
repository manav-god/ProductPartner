import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/sports-club-management-system.json";
import { sportsClubManagementFaqs } from "@/lib/faq-catalog";

const title = "Custom Sports Club Management System for Modern Sports Organizations | Product Partner";
const description =
  "Product Partner builds custom sports club management systems that help sports organizations centralize club operations, simplify administration and create better digital experiences for members, coaches, athletes and administrators.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ConnectedLandingPage content={content} path="/sports-tech/sports-club-management-system" faqs={sportsClubManagementFaqs} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/sports-club-management-system", baseMetadata);
}
