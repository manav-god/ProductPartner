import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { EcommercePage } from "@/components/industries/EcommercePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { ecommerceFaqs } from "@/lib/faq-catalog";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";
import { serviceSchema } from "@/lib/service-schema";

const title = "Ecommerce Products, Built to Grow | Product Partner";
const description =
  "We partner with ecommerce founders and businesses to plan, build and scale digital commerce experiences, from custom storefronts to platforms and applications.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default async function Page() {
  const faqs = await resolvePageFaqs("/ecommerce", ecommerceFaqs);
  const schema = faqPageGraph("/ecommerce", faqs);

  return (
    <>
      <JsonLd data={serviceSchema("/ecommerce")} />
      {schema ? <JsonLd data={schema} /> : null}
      <EcommercePage faqs={faqs} />
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/ecommerce", baseMetadata);
}
