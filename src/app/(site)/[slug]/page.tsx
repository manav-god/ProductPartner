import type { Metadata } from "next";
import { pageUrl } from "@/lib/site-url";
import { loadPageSeoEntry, withPageSeoOverride } from "@/lib/page-seo";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageAuthor } from "@/components/seo/PageAuthor";
import { OfferingPage } from "@/components/services/OfferingPage";
import { getOffering, offeringPages } from "@/lib/offering-pages";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";
import { serviceNode, type ServicePath } from "@/lib/service-schema";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return offeringPages.map((page) => ({ slug: page.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getOffering(slug);
  if (!page) return { title: { absolute: "Product Partner" } };

  const url = `https://www.productpartner.net/${page.slug}`;

  return withPageSeoOverride(`/${page.slug}`, {
    title: page.title,
    description: page.description,
    authors: [{ name: "Product Partner" }],
    robots: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Product Partner",
      title: page.title,
      description: page.description,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
  });
}

export default async function OfferingRoute({ params }: PageProps) {
  const { slug } = await params;
  const page = getOffering(slug);
  if (!page) notFound();

  const path = `/${page.slug}`;
  const url = pageUrl(path);
  const [faqs, seo] = await Promise.all([resolvePageFaqs(path, page.faqs), loadPageSeoEntry(path)]);
  const faqSchema = faqPageGraph(path, faqs);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://www.productpartner.net/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Product Development",
                  item: "https://www.productpartner.net/product-development",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: page.name,
                  item: url,
                },
              ],
            },
            serviceNode(path as ServicePath),
            ...(faqSchema ? faqSchema["@graph"] : []),
          ],
        }}
      />
      <OfferingPage page={{ ...page, faqs }} imageAlt={seo?.imageAlt} />
      <PageAuthor path={path} />
    </>
  );
}
