// Every public page on the live site whose meta title and description can be set in Page SEO.
// The industry and solution pages are hidden on main, so they are not listed here.
// A Page SEO entry overrides the text in the page code; without one the code text is used.

export type SeoPage = { path: string; label: string };

export const seoPages: SeoPage[] = [
  { path: "/", label: "Home" },
  { path: "/work", label: "Our work" },
  { path: "/product-development", label: "Product development" },
  { path: "/product-management", label: "Product management" },
  { path: "/product-marketing", label: "Product marketing" },
  { path: "/blog", label: "Blog" },
  { path: "/contact", label: "Contact" },
  { path: "/privacy", label: "Privacy" },
  { path: "/terms", label: "Terms" },
  { path: "/ai-development", label: "AI development" },
  { path: "/cloud-engineering", label: "Cloud engineering" },
  { path: "/custom-software-development", label: "Custom software development" },
  { path: "/data-engineering", label: "Data engineering" },
  { path: "/mobile-app-development", label: "Mobile app development" },
  { path: "/mvp-app-development", label: "MVP app development" },
  { path: "/saas-platform-development", label: "SaaS platform development" },
  { path: "/sports-mvp-app-development", label: "Sports MVP app development" },
  { path: "/web-application-development", label: "Web application development" },
];

export const seoPagePaths = new Set(seoPages.map((page) => page.path));

export function seoPageLabel(path: string) {
  return seoPages.find((page) => page.path === path)?.label ?? path;
}
