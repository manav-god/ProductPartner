import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { medicalBillingSoftwareDevelopment } from "@/lib/industries/medical-billing-software-development";

const baseMetadata: Metadata = {
  title: { absolute: medicalBillingSoftwareDevelopment.metaTitle },
  description: medicalBillingSoftwareDevelopment.metaDescription,
  keywords: medicalBillingSoftwareDevelopment.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function CustomMedicalBillingSoftwareDevelopmentPage() {
  return <ConnectedIndustryPage page={medicalBillingSoftwareDevelopment} path="/healthcare-technology/custom-medical-billing-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/healthcare-technology/custom-medical-billing-software-development", baseMetadata);
}
