import pages from "@/content/sports-pages.json";
import type { FaqItem } from "@/lib/faq-catalog";

// The sports software pages and the "hire developers" pages, at the top level of the site.
// To add one: an entry in src/content/sports-pages.json (list, meta text, questions), the page's
// content in src/content/pages/<slug>.json, a line in sports-page-content.ts and its Service
// entry in service-schema-pages.json.
export type SportsPage = {
  slug: string;
  label: string;
  group: "software" | "hire";
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  faqs: FaqItem[];
};

export const sportsPages = pages as SportsPage[];

export function getSportsPage(slug: string) {
  return sportsPages.find((page) => page.slug === slug);
}
