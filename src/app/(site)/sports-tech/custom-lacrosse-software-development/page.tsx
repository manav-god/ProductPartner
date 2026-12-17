import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedIndustryPage } from "@/components/industries/ConnectedIndustryPage";
import { lacrosseSoftwareDevelopment } from "@/lib/industries/lacrosse-software-development";

const baseMetadata: Metadata = {
  title: { absolute: lacrosseSoftwareDevelopment.metaTitle },
  description: lacrosseSoftwareDevelopment.metaDescription,
  keywords: lacrosseSoftwareDevelopment.searchKeywords,
  robots: { index: true, follow: true },
};

export const revalidate = 60;

export default function CustomLacrosseSoftwareDevelopmentPage() {
  return <ConnectedIndustryPage page={lacrosseSoftwareDevelopment} path="/sports-tech/custom-lacrosse-software-development" />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/custom-lacrosse-software-development", baseMetadata);
}
