import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { WarehouseManagementPage } from "@/components/solutions/WarehouseManagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { warehouseManagementFaqs } from "@/lib/faq-catalog";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";

const title = "Warehouse Management System Development | Custom WMS Software";
const description =
  "Build a custom warehouse management system for your operation. Real-time inventory, picking, packing, shipping, and automation — engineered for U.S. businesses.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default async function Page() {
  const faqs = await resolvePageFaqs("/ecommerce/warehouse-management-system", warehouseManagementFaqs);
  const schema = faqPageGraph("/ecommerce/warehouse-management-system", faqs);

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <WarehouseManagementPage faqs={faqs} />
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/ecommerce/warehouse-management-system", baseMetadata);
}
