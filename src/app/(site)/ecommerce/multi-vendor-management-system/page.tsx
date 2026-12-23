import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/multi-vendor-management-system.json";
import { multiVendorFaqs } from "@/lib/faq-catalog";

const title = "Multi Vendor Management System Development | Custom Marketplace Software";
const description =
  "Build a custom multi vendor management system for your marketplace. Vendor onboarding, commission, payouts, and analytics — engineered for U.S. businesses.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ConnectedLandingPage content={content} path="/ecommerce/multi-vendor-management-system" faqs={multiVendorFaqs} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/ecommerce/multi-vendor-management-system", baseMetadata);
}
