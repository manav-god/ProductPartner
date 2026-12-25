import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { notFound } from "next/navigation";
import { CaseStudyContent } from "@/components/work/CaseStudyContent";
import { focusKeywords } from "@/lib/focus-keywords";
import { getPublishedCaseStudy } from "@/lib/get-case-studies";
import { pageUrl } from "@/lib/schema";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = await getPublishedCaseStudy(slug);

  if (!study) {
    return { title: { absolute: "Case Study | Product Partner" } };
  }

  const title =
    study.metaTitle.trim() || study.title || "Case Study | Product Partner";
  const description =
    study.metaDescription.trim() ||
    study.lead.trim() ||
    study.description.trim() ||
    undefined;
  const keywords = focusKeywords(study.focusKeywords);
  const url = pageUrl(`/work/${study.slug}`);
  const canonical = study.canonicalUrl || url;
  const image = study.image
    ? [{ url: study.image, alt: study.imageAlt || study.title }]
    : undefined;

  return {
    title: { absolute: title },
    description,
    ...(keywords.length > 0 ? { keywords } : {}),
    authors: [{ name: "Product Partner" }],
    robots: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      siteName: "Product Partner",
      title,
      description,
      url: canonical,
      images: image,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = await getPublishedCaseStudy(slug);

  if (!study) {
    notFound();
  }

  const url = pageUrl(`/work/${study.slug}`);
  const keywords = focusKeywords(study.focusKeywords);
  const title = study.metaTitle.trim() || study.title;
  const description =
    study.metaDescription.trim() ||
    study.lead.trim() ||
    study.description.trim();
  const image = study.image || undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        url,
        headline: study.title,
        description: study.lead || description || undefined,
        ...(keywords.length > 0 ? { keywords: keywords.join(", ") } : {}),
        ...(keywords[0]
          ? { about: { "@type": "Thing", name: keywords[0] } }
          : { about: { "@id": "https://www.productpartner.net/#organization" } }),
        image,
        ...(study.createdAt ? { datePublished: study.createdAt } : {}),
        ...(study.updatedAt || study.createdAt
          ? { dateModified: study.updatedAt || study.createdAt }
          : {}),
        inLanguage: "en-US",
        author: {
          "@type": "Organization",
          name: "Product Partner",
          url: "https://www.productpartner.net/",
        },
        publisher: {
          "@type": "Organization",
          name: "Product Partner",
          url: "https://www.productpartner.net/",
        },
        mainEntityOfPage: { "@id": `${url}#webpage` },
        isPartOf: { "@id": "https://www.productpartner.net/#website" },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description: description || undefined,
        isPartOf: { "@id": "https://www.productpartner.net/#website" },
        mainEntity: { "@id": `${url}#article` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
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
            item: "https://www.productpartner.net/work",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: study.title,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <CaseStudyContent study={study} />
    </>
  );
}
