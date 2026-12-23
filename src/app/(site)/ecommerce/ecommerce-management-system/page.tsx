import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import content from "@/content/pages/ecommerce-management-system.json";
import { ecommerceManagementFaqs } from "@/lib/faq-catalog";

const title = "Custom Ecommerce Management System for Growing Businesses | Product Partner";
const description =
  "Product Partner builds custom ecommerce management systems that help businesses centralize ecommerce operations, streamline workflows and manage their online commerce activities through one connected digital platform.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default function Page() {
  return <ConnectedLandingPage content={content} path="/ecommerce/ecommerce-management-system" faqs={ecommerceManagementFaqs} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/ecommerce/ecommerce-management-system", baseMetadata);
}
