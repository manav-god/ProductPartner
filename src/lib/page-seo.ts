import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { authorOf, type Author, type AuthorDoc } from "@/lib/author";
import { canonicalUrlOf } from "@/lib/canonical-url";
import { getCms } from "@/lib/cms";
import { focusKeywords } from "@/lib/focus-keywords";
import { resolvePageFaqs } from "@/lib/resolve-faqs";
import { pageUrl } from "@/lib/site-url";
import {
  pageSeoDefaults,
  type FaqItem,
  type PageSeoEntry,
} from "@/lib/page-seo-defaults";

export type { FaqItem, PageSeoEntry };
export { pageSeoDefaults };

/** What the admin can set for a page in Page SEO. */
type PageSeoFields = {
  metaTitle: string;
  metaDescription: string;
  focusKeywords?: string[];
  canonicalUrl?: string | null;
  imageAlt?: string | null;
  author?: Author | null;
};

type PageSeoDoc = {
  label?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  focusKeywords?: { phrase?: string | null }[] | null;
  canonicalUrl?: string | null;
  imageAlt?: string | null;
  author?: AuthorDoc | number | null;
};

/** The page's Page SEO entry, or null when it has none. */
export const loadPageSeoEntry = unstable_cache(
  async (path: string): Promise<(PageSeoFields & { label: string }) | null> => {
    try {
      const payload = await getCms();
      const result = await payload.find({
        collection: "page-seo",
        where: { path: { equals: path } },
        // 2 = the author and the author's photo
        depth: 2,
        limit: 1,
      });
      const doc = result.docs[0] as PageSeoDoc | undefined;
      const metaTitle = doc?.metaTitle?.trim();
      const metaDescription = doc?.metaDescription?.trim();
      if (!doc || !metaTitle || !metaDescription) return null;
      return {
        label: doc.label?.trim() ?? "",
        metaTitle,
        metaDescription,
        focusKeywords: focusKeywords((doc.focusKeywords ?? []).map((row) => row.phrase)),
        canonicalUrl: canonicalUrlOf(doc.canonicalUrl),
        imageAlt: doc.imageAlt?.trim() || null,
        author: authorOf(doc.author),
      };
    } catch {
      return null;
    }
  },
  ["page-seo-entry"],
  { revalidate: 60 },
);

/** Title, description and questions of a page: from the admin, else the defaults in the code. */
export async function resolvePageSeo(path: string): Promise<PageSeoEntry & PageSeoFields> {
  const fallback = pageSeoDefaults.find((entry) => entry.path === path) ?? pageSeoDefaults[0];
  const [entry, faqs] = await Promise.all([
    loadPageSeoEntry(path),
    resolvePageFaqs(path, fallback.faqs ?? []),
  ]);
  return entry
    ? { ...entry, label: entry.label || fallback.label, path, faqs }
    : { ...fallback, faqs };
}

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
  seo: PageSeoFields & { path?: string },
): Metadata {
  if (seo.canonicalUrl) {
    // An address set in the admin wins over the page's own, in the canonical link and og:url.
    metadata = {
      ...metadata,
      alternates: { ...metadata.alternates, canonical: seo.canonicalUrl },
      openGraph: { ...metadata.openGraph, url: seo.canonicalUrl },
    };
  } else if (seo.path) {
    metadata = withCanonical(seo.path, metadata);
  }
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
    ...(seo.focusKeywords?.length ? { keywords: seo.focusKeywords } : {}),
    ...(seo.author ? { authors: [{ name: seo.author.name }] } : {}),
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

/**
 * Uses the page's Page SEO entry when one exists; otherwise keeps the
 * title, description and keywords written in the page code.
 */
export async function withPageSeoOverride(
  path: string,
  metadata: Metadata,
): Promise<Metadata> {
  const seo = await loadPageSeoEntry(path);
  const withUrl = withCanonical(path, metadata);
  return seo ? withAdminSeo(withUrl, seo) : withUrl;
}
