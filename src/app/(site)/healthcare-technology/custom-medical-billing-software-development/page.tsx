import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/custom-medical-billing-software-development.json";
import { medicalBillingSoftwareDevelopment } from "@/lib/industries/medical-billing-software-development";

const baseMetadata: Metadata = {
  title: { absolute: medicalBillingSoftwareDevelopment.metaTitle },
  description: medicalBillingSoftwareDevelopment.metaDescription,
  keywords: medicalBillingSoftwareDevelopment.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function CustomMedicalBillingSoftwareDevelopmentPage() {
  return <ConnectedLandingPage content={content} path="/healthcare-technology/custom-medical-billing-software-development" faqs={medicalBillingSoftwareDevelopment.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/healthcare-technology/custom-medical-billing-software-development", baseMetadata);
}
