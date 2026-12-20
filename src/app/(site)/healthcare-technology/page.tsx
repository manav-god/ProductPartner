import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { HealthcareTechPage } from "@/components/industries/HealthcareTechPage";
import { healthcareTechFaqs } from "@/lib/faq-catalog";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";
import { serviceSchema } from "@/lib/service-schema";

const title = "Healthcare Technology Solutions | Product Partner";
const description =
  "Custom healthcare software for billing, interoperability, patient engagement and clinical operations. Product Partner builds practical digital health products.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default async function Page() {
  const faqs = await resolvePageFaqs("/healthcare-technology", healthcareTechFaqs);
  const schema = faqPageGraph("/healthcare-technology", faqs);

  return (
    <>
      <JsonLd data={serviceSchema("/healthcare-technology")} />
      {schema ? <JsonLd data={schema} /> : null}
      <HealthcareTechPage faqs={faqs} />
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/healthcare-technology", baseMetadata);
}
