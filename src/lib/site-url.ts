// The one public address of the site: the www host, no trailing slash (this is what the live site serves;
// productpartner.net and addresses ending in "/" redirect here). Use these helpers for every absolute URL.
export const SITE_URL = "https://www.productpartner.net";

/** Absolute URL for a site path: "/" stays "/", every other path has no trailing slash. */
export function pageUrl(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path.replace(/\/+$/, "")}`;
}
