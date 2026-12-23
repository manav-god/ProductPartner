import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/laboratory-management-software-development.json";
import { laboratoryManagement } from "@/lib/industries/laboratory-management";

const baseMetadata: Metadata = {
  title: { absolute: laboratoryManagement.metaTitle },
  description: laboratoryManagement.metaDescription,
  keywords: laboratoryManagement.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function LaboratoryManagementPage() {
  return <ConnectedLandingPage content={content} path="/healthcare-technology/laboratory-management-software-development" faqs={laboratoryManagement.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/healthcare-technology/laboratory-management-software-development", baseMetadata);
}
