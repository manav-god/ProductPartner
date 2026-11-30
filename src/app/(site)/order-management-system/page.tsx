import { notFound } from "next/navigation";

/* Temporarily hidden on main — live on the testing branch
import type { Metadata } from "next";
import { OrderManagementPage } from "@/components/solutions/OrderManagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { orderManagementFaqs } from "@/lib/faq-catalog";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";

const title = "Order Management System Development | Custom OMS Software";
const description =
  "Build a custom Order Management System for your business. Order processing, inventory sync, fulfillment, and returns — engineered for U.S. companies.";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default async function Page() {
  const faqs = await resolvePageFaqs("/order-management-system", orderManagementFaqs);
  const schema = faqPageGraph("/order-management-system", faqs);

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <OrderManagementPage faqs={faqs} />
    </>
  );
}
*/

export default function Page() {
  notFound();
}
