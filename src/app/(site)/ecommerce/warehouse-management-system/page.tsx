import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/warehouse-management-system.json";
import { warehouseManagementFaqs } from "@/lib/faq-catalog";

const title = "Warehouse Management System Development | Custom WMS Software";
const description =
  "Build a custom warehouse management system for your operation. Real-time inventory, picking, packing, shipping, and automation — engineered for U.S. businesses.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ConnectedLandingPage content={content} path="/ecommerce/warehouse-management-system" faqs={warehouseManagementFaqs} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/ecommerce/warehouse-management-system", baseMetadata);
}
