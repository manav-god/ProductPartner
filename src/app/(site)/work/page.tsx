import type { Metadata } from "next";
import { WorkContent } from "@/components/work/WorkContent";
import { PageAuthor } from "@/components/seo/PageAuthor";
import { resolvePageSeo, withAdminSeo } from "@/lib/page-seo";

export const revalidate = 60;

const title = "Our Work | Product Partner";
const description =
  "Product partnerships that deliver results. Selected engagements across product development, fractional leadership, and go-to-market.";
const url = "https://www.productpartner.net/work";

const pageMetadata: Metadata = {
  title,
  description,
  authors: [{ name: "Product Partner" }],
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  alternates: {
    canonical: url,
  },
  openGraph: {
    type: "website",
    siteName: "Product Partner",
    title,
    description,
    url,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.productpartner.net/work#webpage",
      url,
      name: title,
      description,
      isPartOf: { "@id": "https://www.productpartner.net/#website" },
      about: { "@id": "https://www.productpartner.net/#organization" },
      dateModified: "2026-09-20",
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.productpartner.net/work#breadcrumb",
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
          name: "Our Work",
          item: url,
        },
      ],
    },
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  return withAdminSeo(pageMetadata, await resolvePageSeo("/work"));
}

export default async function WorkPage() {
  const seo = await resolvePageSeo("/work");
  const data = {
    ...jsonLd,
    "@graph": jsonLd["@graph"].map((node, index) =>
      index === 0
        ? { ...node, name: seo.metaTitle, description: seo.metaDescription }
        : node,
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
      <WorkContent />
      <PageAuthor path="/work" />
    </>
  );
}
