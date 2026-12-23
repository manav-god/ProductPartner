import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/custom-lacrosse-software-development.json";
import { lacrosseSoftwareDevelopment } from "@/lib/industries/lacrosse-software-development";

const baseMetadata: Metadata = {
  title: { absolute: lacrosseSoftwareDevelopment.metaTitle },
  description: lacrosseSoftwareDevelopment.metaDescription,
  keywords: lacrosseSoftwareDevelopment.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function CustomLacrosseSoftwareDevelopmentPage() {
  return <ConnectedLandingPage content={content} path="/sports-tech/custom-lacrosse-software-development" faqs={lacrosseSoftwareDevelopment.faqs.items} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/custom-lacrosse-software-development", baseMetadata);
}
