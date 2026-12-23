import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/custom-healthcare-interoperability-software-development.json";
import { healthcareInteroperability } from "@/lib/industries/healthcare-interoperability";

const baseMetadata: Metadata = {
  title: { absolute: healthcareInteroperability.metaTitle },
  description: healthcareInteroperability.metaDescription,
  keywords: healthcareInteroperability.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function CustomHealthcareInteroperabilityPage() {
  return <ConnectedLandingPage content={content} path="/healthcare-technology/custom-healthcare-interoperability-software-development" faqs={healthcareInteroperability.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/healthcare-technology/custom-healthcare-interoperability-software-development", baseMetadata);
}
