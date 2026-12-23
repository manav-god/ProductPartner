import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/tournament-management-system.json";
import { tournamentManagementFaqs } from "@/lib/faq-catalog";

const title = "Custom Tournament Management System for Modern Sports Organizations | Product Partner";
const description =
  "Product Partner builds custom tournament management systems that help sports organizations simplify event operations, manage competitions and deliver better digital experiences for teams, players, coaches and fans.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ConnectedLandingPage content={content} path="/sports-tech/tournament-management-system" faqs={tournamentManagementFaqs} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech/tournament-management-system", baseMetadata);
}
