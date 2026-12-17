import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { MultiVendorPage } from "@/components/solutions/MultiVendorPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { multiVendorFaqs } from "@/lib/faq-catalog";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";

const title = "Multi Vendor Management System Development | Custom Marketplace Software";
const description =
  "Build a custom multi vendor management system for your marketplace. Vendor onboarding, commission, payouts, and analytics — engineered for U.S. businesses.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default async function Page() {
  const faqs = await resolvePageFaqs("/ecommerce/multi-vendor-management-system", multiVendorFaqs);
  const schema = faqPageGraph("/ecommerce/multi-vendor-management-system", faqs);

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <MultiVendorPage faqs={faqs} />
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/ecommerce/multi-vendor-management-system", baseMetadata);
}
