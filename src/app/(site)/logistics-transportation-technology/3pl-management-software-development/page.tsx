import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/3pl-management-software-development.json";
import { threePlManagement } from "@/lib/industries/3pl-management";

const baseMetadata: Metadata = {
  title: { absolute: threePlManagement.metaTitle },
  description: threePlManagement.metaDescription,
  keywords: threePlManagement.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function ThreePlManagementPage() {
  return <ConnectedLandingPage content={content} path="/logistics-transportation-technology/3pl-management-software-development" faqs={threePlManagement.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/logistics-transportation-technology/3pl-management-software-development", baseMetadata);
}
