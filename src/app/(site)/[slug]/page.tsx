import type { Metadata } from "next";
import { pageUrl } from "@/lib/site-url";
import { loadPageSeoEntry, withPageSeoOverride } from "@/lib/page-seo";
import { notFound } from "next/navigation";
import { ConnectedLandingPage } from "@/components/pages/ConnectedLandingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageAuthor } from "@/components/seo/PageAuthor";
import { OfferingPage } from "@/components/services/OfferingPage";
import { getOffering, offeringPages } from "@/lib/offering-pages";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { faqPageGraph } from "@/lib/schema";
import { serviceNode, type ServicePath } from "@/lib/service-schema";
import { sportsPageContent } from "@/lib/sports-page-content";
import { getSportsPage, sportsPages } from "@/lib/sports-pages";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [...offeringPages, ...sportsPages].map((page) => ({ slug: page.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const sportsPage = getSportsPage(slug);
  if (sportsPage) {
    return withPageSeoOverride(`/${slug}`, {
      title: { absolute: sportsPage.metaTitle },
      description: sportsPage.metaDescription,
      keywords: sportsPage.keywords,
      robots: { index: true, follow: true },
    });
  }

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
  const sportsPage = getSportsPage(slug);
  if (sportsPage) {
    return (
      <ConnectedLandingPage
        content={sportsPageContent[slug]}
        path={`/${slug}` as ServicePath}
        faqs={sportsPage.faqs}
      />
    );
  }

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
