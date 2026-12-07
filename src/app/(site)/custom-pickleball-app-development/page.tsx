import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { pickleballAppDevelopment } from "@/lib/industries/pickleball-app-development";

const baseMetadata: Metadata = {
  title: { absolute: pickleballAppDevelopment.metaTitle },
  description: pickleballAppDevelopment.metaDescription,
  keywords: pickleballAppDevelopment.searchKeywords,
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default function CustomPickleballAppDevelopmentPage() {
  return <ConnectedIndustryPage page={pickleballAppDevelopment} path="/custom-pickleball-app-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/custom-pickleball-app-development", baseMetadata);
}
