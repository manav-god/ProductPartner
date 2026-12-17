import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { InventoryManagementPage } from "@/components/solutions/InventoryManagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { inventoryManagementFaqs } from "@/lib/faq-catalog";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";

const title = "Inventory Management System Development | Custom Inventory Software";
const description =
  "Build a custom inventory management system for your business. Real-time stock visibility, replenishment, multi-location tracking, and integrations — engineered for U.S. companies.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default async function Page() {
  const faqs = await resolvePageFaqs("/ecommerce/inventory-management-system", inventoryManagementFaqs);
  const schema = faqPageGraph("/ecommerce/inventory-management-system", faqs);

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <InventoryManagementPage faqs={faqs} />
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/ecommerce/inventory-management-system", baseMetadata);
}
