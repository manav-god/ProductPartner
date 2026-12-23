import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/inventory-management-system.json";
import { inventoryManagementFaqs } from "@/lib/faq-catalog";

const title = "Inventory Management System Development | Custom Inventory Software";
const description =
  "Build a custom inventory management system for your business. Real-time stock visibility, replenishment, multi-location tracking, and integrations — engineered for U.S. companies.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ConnectedLandingPage content={content} path="/ecommerce/inventory-management-system" faqs={inventoryManagementFaqs} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/ecommerce/inventory-management-system", baseMetadata);
}
