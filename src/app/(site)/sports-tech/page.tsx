import type { Metadata } from "next";
import { withPageSeoOverride } from "@/lib/page-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SportsTechPage } from "@/components/industries/SportsTechPage";
import { sportsTechFaqs } from "@/lib/faq-catalog";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";
import { serviceSchema } from "@/lib/service-schema";

const title = "Sports Tech Solutions for Every Sport | Product Partner";
const description =
  "Custom sports technology for leagues, clubs, teams and tournament organizers. Product Partner builds management platforms, apps and competition systems.";

export const revalidate = 60;

const baseMetadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
};

export default async function Page() {
  const faqs = await resolvePageFaqs("/sports-tech", sportsTechFaqs);
  const schema = faqPageGraph("/sports-tech", faqs);

  return (
    <>
      <JsonLd data={serviceSchema("/sports-tech")} />
      {schema ? <JsonLd data={schema} /> : null}
      <SportsTechPage faqs={faqs} />
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeoOverride("/sports-tech", baseMetadata);
}
