import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/order-management-system.json";
import { orderManagementFaqs } from "@/lib/faq-catalog";

const title = "Order Management System Development | Custom OMS Software";
const description =
  "Build a custom Order Management System for your business. Order processing, inventory sync, fulfillment, and returns — engineered for U.S. companies.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ConnectedLandingPage content={content} path="/ecommerce/order-management-system" faqs={orderManagementFaqs} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/ecommerce/order-management-system", baseMetadata);
}
