import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { OrderManagementPage } from "@/components/solutions/OrderManagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { orderManagementFaqs } from "@/lib/faq-catalog";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";

const title = "Order Management System Development | Custom OMS Software";
const description =
  "Build a custom Order Management System for your business. Order processing, inventory sync, fulfillment, and returns — engineered for U.S. companies.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default async function Page() {
  const faqs = await resolvePageFaqs("/ecommerce/order-management-system", orderManagementFaqs);
  const schema = faqPageGraph("/ecommerce/order-management-system", faqs);

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <OrderManagementPage faqs={faqs} />
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/ecommerce/order-management-system", baseMetadata);
}
