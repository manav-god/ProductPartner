import { seoPagePaths } from "@/lib/seo-pages";
import { pageUrl } from "@/lib/site-url";

type Result = { url: string; error?: undefined } | { url?: undefined; error: string };

const siteHosts = new Set(["www.productpartner.net", "productpartner.net"]);

/** Reads a canonical address typed in the admin: a full https:// link, or a path on this site such as /sports-tech. */
export function parseCanonicalUrl(value: string): Result {
  const text = value.trim();
  const isPath = text.startsWith("/") && !text.startsWith("//");

  let link: URL;
  try {
    link = new URL(text, isPath ? pageUrl("/") : undefined);
  } catch {
    return { error: "Use a full link starting with https://, or a path on this site such as /sports-tech." };
  }

  if (link.protocol !== "https:") return { error: "The link must start with https://." };
  if (link.hash) return { error: "Remove the # part of the link." };
  if (!siteHosts.has(link.hostname)) return { url: link.toString() };

  // A wrong address here can take the page out of Google, so links to this site must point at a real page.
  const path = link.pathname.replace(/\/+$/, "") || "/";
  if (!seoPagePaths.has(path) && !/^\/(blog|work)\/[^/]+$/.test(path)) {
    return { error: `There is no page at ${path} on this site.` };
  }
  return { url: pageUrl(path) };
}

/** The canonical address set in the admin, or null when the field is empty or can't be read. */
export function canonicalUrlOf(value: string | null | undefined): string | null {
  return value?.trim() ? (parseCanonicalUrl(value).url ?? null) : null;
}
