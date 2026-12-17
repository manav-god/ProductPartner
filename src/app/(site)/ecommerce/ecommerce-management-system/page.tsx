import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { EcommerceManagementPage } from "@/components/solutions/EcommerceManagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { ecommerceManagementFaqs } from "@/lib/faq-catalog";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";

const title = "Custom Ecommerce Management System for Growing Businesses | Product Partner";
const description =
  "Product Partner builds custom ecommerce management systems that help businesses centralize ecommerce operations, streamline workflows and manage their online commerce activities through one connected digital platform.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default async function Page() {
  const faqs = await resolvePageFaqs("/ecommerce/ecommerce-management-system", ecommerceManagementFaqs);
  const schema = faqPageGraph("/ecommerce/ecommerce-management-system", faqs);

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <EcommerceManagementPage faqs={faqs} />
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/ecommerce/ecommerce-management-system", baseMetadata);
}
