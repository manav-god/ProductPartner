import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/custom-pickleball-app-development.json";
import { pickleballAppDevelopment } from "@/lib/industries/pickleball-app-development";

const baseMetadata: Metadata = {
  title: { absolute: pickleballAppDevelopment.metaTitle },
  description: pickleballAppDevelopment.metaDescription,
  keywords: pickleballAppDevelopment.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function CustomPickleballAppDevelopmentPage() {
  return <ConnectedLandingPage content={content} path="/sports-tech/custom-pickleball-app-development" faqs={pickleballAppDevelopment.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/custom-pickleball-app-development", baseMetadata);
}
