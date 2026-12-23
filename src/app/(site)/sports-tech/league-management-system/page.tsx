import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/league-management-system.json";
import { leagueManagementFaqs } from "@/lib/faq-catalog";

const title = "League Management System Built for Modern Sports Leagues | Product Partner";
const description =
  "Product Partner builds custom league management systems that help sports organizations streamline operations, improve participant experiences and manage competitions through one connected digital platform.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ConnectedLandingPage content={content} path="/sports-tech/league-management-system" faqs={leagueManagementFaqs} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/league-management-system", baseMetadata);
}
