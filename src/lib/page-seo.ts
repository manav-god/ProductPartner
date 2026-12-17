import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { getCms } from "@/lib/cms";
import { pageUrl } from "@/lib/site-url";
import {
  pageSeoDefaults,
  type FaqItem,
  type PageSeoEntry,
} from "@/lib/page-seo-defaults";

export type { FaqItem, PageSeoEntry };
export { pageSeoDefaults };

export const resolvePageSeo = unstable_cache(
  async (path: string): Promise<PageSeoEntry> => {
  const fallback =
    pageSeoDefaults.find((entry) => entry.path === path) ?? pageSeoDefaults[0];

  try {
    const payload = await getCms();
    const result = await payload.find({
      collection: "page-seo",
      where: { path: { equals: path } },
      limit: 1,
    });
    const doc = result.docs[0];
    let faqs = fallback.faqs ?? [];

    try {
      const faqResult = await payload.find({
        collection: "faqs",
        where: { page: { equals: path } },
        limit: 1,
      });
      const set = faqResult.docs[0];
      const items = Array.isArray(set?.items) ? set.items : [];
      const fromCms = items.flatMap((item) => {
        if (!item?.question || !item?.answer) return [];
        return [{ question: item.question, answer: item.answer }];
      });
      if (fromCms.length) faqs = fromCms;
    } catch {
      faqs = fallback.faqs ?? [];
    }

    if (doc?.metaTitle && doc?.metaDescription) {
      return {
        label: doc.label || fallback.label,
        path,
        metaTitle: doc.metaTitle,
        metaDescription: doc.metaDescription,
        faqs,
      };
    }

    return { ...fallback, faqs };
  } catch {
    return { ...fallback, faqs: fallback.faqs ?? [] };
  }
  },
  ["page-seo"],
  { revalidate: 60 },
);

/** Every page gets one canonical address (www, no trailing slash); og:url matches it. */
export function withCanonical(path: string, metadata: Metadata): Metadata {
  const url = pageUrl(path);
  const openGraph = metadata.openGraph && typeof metadata.openGraph === "object" ? metadata.openGraph : {};
  return {
    ...metadata,
    alternates: { ...metadata.alternates, canonical: metadata.alternates?.canonical ?? url },
    openGraph: { ...openGraph, url: openGraph.url ?? url },
  };
}

export function withAdminSeo(
  metadata: Metadata,
  seo: Pick<PageSeoEntry, "metaTitle" | "metaDescription"> & { path?: string },
): Metadata {
  if (seo.path) metadata = withCanonical(seo.path, metadata);
  const openGraph =
    metadata.openGraph && typeof metadata.openGraph === "object"
      ? metadata.openGraph
      : {};
  const twitter =
    metadata.twitter && typeof metadata.twitter === "object"
      ? metadata.twitter
      : {};

  return {
    ...metadata,
    title: { absolute: seo.metaTitle },
    description: seo.metaDescription,
    openGraph: {
      ...openGraph,
      title: seo.metaTitle,
      description: seo.metaDescription,
    },
    twitter: {
      ...twitter,
      title: seo.metaTitle,
      description: seo.metaDescription,
    },
  };
}

const loadPageSeoOverride = unstable_cache(
  async (
    path: string,
  ): Promise<Pick<PageSeoEntry, "metaTitle" | "metaDescription"> | null> => {
    try {
      const payload = await getCms();
      const result = await payload.find({
        collection: "page-seo",
        where: { path: { equals: path } },
        depth: 0,
        limit: 1,
      });
      const doc = result.docs[0];
      const metaTitle = typeof doc?.metaTitle === "string" ? doc.metaTitle.trim() : "";
      const metaDescription =
        typeof doc?.metaDescription === "string" ? doc.metaDescription.trim() : "";
      return metaTitle && metaDescription ? { metaTitle, metaDescription } : null;
    } catch {
      return null;
    }
  },
  ["page-seo-override"],
  { revalidate: 60 },
);

/**
 * Uses the page's Page SEO entry when one exists; otherwise keeps the
 * title and description written in the page code.
 */
export async function withPageSeoOverride(
  path: string,
  metadata: Metadata,
): Promise<Metadata> {
  const seo = await loadPageSeoOverride(path);
  const withUrl = withCanonical(path, metadata);
  return seo ? withAdminSeo(withUrl, seo) : withUrl;
}
