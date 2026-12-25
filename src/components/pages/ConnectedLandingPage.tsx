import { JsonLd } from "@/components/seo/JsonLd";
import { PageAuthor } from "@/components/seo/PageAuthor";
import type { FaqItem } from "@/lib/faq-catalog";
import type { LandingContent } from "@/lib/page-content";
import { loadPageSeoEntry } from "@/lib/page-seo";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";
import { serviceSchema, type ServicePath } from "@/lib/service-schema";
import { LandingPage } from "./LandingPage";

/**
 * An industry or solution page with its structured data. `content` is the page's JSON file from
 * src/content/pages; the questions come from the admin, with `faqs` as the fallback.
 */
export async function ConnectedLandingPage({
  content,
  path,
  faqs: fallback,
}: {
  content: { path: string };
  path: ServicePath;
  faqs: FaqItem[];
}) {
  const [faqs, seo] = await Promise.all([resolvePageFaqs(path, fallback), loadPageSeoEntry(path)]);
  const faqSchema = faqPageGraph(path, faqs);

  return (
    <>
      <JsonLd data={serviceSchema(path)} />
      {faqSchema ? <JsonLd data={faqSchema} /> : null}
      <LandingPage content={content as LandingContent} faqs={faqs} imageAlt={seo?.imageAlt} />
      <PageAuthor path={path} />
    </>
  );
}
