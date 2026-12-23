import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/basketball-management-software-development.json";
import { basketballManagement } from "@/lib/industries/basketball-management";

const baseMetadata: Metadata = {
  title: { absolute: basketballManagement.metaTitle },
  description: basketballManagement.metaDescription,
  keywords: basketballManagement.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function BasketballManagementPage() {
  return <ConnectedLandingPage content={content} path="/sports-tech/basketball-management-software-development" faqs={basketballManagement.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/basketball-management-software-development", baseMetadata);
}
