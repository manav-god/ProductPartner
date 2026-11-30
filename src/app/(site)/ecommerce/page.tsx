import { notFound } from "next/navigation";

/* Temporarily hidden on main — live on the testing branch
import type { Metadata } from "next";
import { EcommercePage } from "@/components/industries/EcommercePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { ecommerceFaqs } from "@/lib/faq-catalog";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";

const title = "Ecommerce Products, Built to Grow | Product Partner";
const description =
  "We partner with ecommerce founders and businesses to plan, build and scale digital commerce experiences, from custom storefronts to platforms and applications.";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default async function Page() {
  const faqs = await resolvePageFaqs("/ecommerce", ecommerceFaqs);
  const schema = faqPageGraph("/ecommerce", faqs);

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      <EcommercePage faqs={faqs} />
    </>
  );
}
*/

export default function Page() {
  notFound();
}
