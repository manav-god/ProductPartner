import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageAuthor } from "@/components/seo/PageAuthor";
import { serviceFontClasses } from "@/components/services/service-fonts";
import { offeringPages } from "@/lib/offering-pages";
import { resolvePageSeo, withAdminSeo } from "@/lib/page-seo";
import { pageGraph } from "@/lib/schema";
import { seoPages } from "@/lib/seo-pages";
import { pageUrl } from "@/lib/site-url";
import { sportsPages } from "@/lib/sports-pages";
import "./sitemap.css";

// Layout follows the "Sitemap page" board of the design file; widths follow the rest of the site.

export const revalidate = 60;

const path = "/sitemap";
const title = "Sitemap | Product Partner";
const description =
  "Every page on the Product Partner website: services, solutions, industries, case studies, blog posts and company pages.";

const pageMetadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl(path) },
  openGraph: {
    type: "website",
    siteName: "Product Partner",
    title,
    description,
    url: pageUrl(path),
  },
  twitter: { card: "summary_large_image", title, description },
};

export async function generateMetadata(): Promise<Metadata> {
  return withAdminSeo(pageMetadata, await resolvePageSeo(path));
}

type SitemapLink = { label: string; href: string };
type SitemapList = { eyebrow?: string; links: SitemapLink[] };
type SitemapGroup = { title: string; hub?: string; lists: SitemapList[] };

const labelFor = (href: string) => seoPages.find((page) => page.path === href)?.label ?? href;
const byLabel = (a: SitemapLink, b: SitemapLink) => a.label.localeCompare(b.label);

// Solution pages are listed in their own group (in this order), not under their industry.
const solutions = {
  Ecommerce: [
    "/ecommerce/inventory-management-system",
    "/ecommerce/multi-vendor-management-system",
    "/ecommerce/order-management-system",
    "/ecommerce/warehouse-management-system",
  ],
  Sports: [
    "/sports-tech/sports-club-management-system",
    "/sports-tech/tournament-management-system",
    "/sports-tech/athlete-management-system",
    "/sports-tech/league-management-system",
  ],
};

const industryHubs = [
  "/sports-tech",
  "/healthcare-technology",
  "/logistics-transportation-technology",
  "/ecommerce",
];

// Not listed in the design.
const notListed = new Set(["/privacy", "/terms", path]);

/** Groups every page from the Page SEO list; a page added later shows under "More pages". */
function buildGroups(): SitemapGroup[] {
  const used = new Set<string>(notListed);
  const take = (href: string): SitemapLink => {
    used.add(href);
    return { label: labelFor(href), href };
  };
  const sportsLinks = (group: "software" | "hire") =>
    sportsPages
      .filter((page) => page.group === group)
      .map((page) => take(`/${page.slug}`))
      .sort(byLabel);
  const solutionPaths = new Set(Object.values(solutions).flat());

  const groups: SitemapGroup[] = [
    { title: "Main pages", lists: [{ links: ["/", "/work", "/blog", "/contact"].map(take) }] },
    {
      title: "Services",
      lists: [{ links: ["/product-development", "/product-management", "/product-marketing"].map(take) }],
    },
    {
      title: "Product Development Services",
      lists: [{ links: offeringPages.map((page) => take(`/${page.slug}`)).sort(byLabel) }],
    },
    ...industryHubs.map((hub) => {
      used.add(hub);
      return {
        title: labelFor(hub),
        hub,
        lists: [
          {
            links: seoPages
              .filter((page) => page.path.startsWith(`${hub}/`) && !solutionPaths.has(page.path))
              .map((page) => take(page.path))
              .sort(byLabel),
          },
        ],
      };
    }),
    {
      title: "Solutions (Sports & Ecommerce)",
      lists: Object.entries(solutions).map(([eyebrow, hrefs]) => ({ eyebrow, links: hrefs.map(take) })),
    },
    {
      title: "Sports software development",
      lists: [{ links: sportsLinks("software") }],
    },
    {
      title: "Hire sports developers",
      lists: [{ links: sportsLinks("hire") }],
    },
  ];

  const more = seoPages.filter((page) => !used.has(page.path)).map((page) => take(page.path));
  if (more.length) groups.push({ title: "More pages", lists: [{ links: more }] });
  return groups;
}

export default async function SitemapPage() {
  const seo = await resolvePageSeo(path);
  const groups = buildGroups();

  return (
    <>
      <JsonLd
        data={pageGraph({
          path,
          name: seo.metaTitle,
          description: seo.metaDescription,
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Sitemap", path },
          ],
        })}
      />
      <div className={`sm-page ${serviceFontClasses}`}>
        <section className="canvas-dots sm-hero">
          <div className="sm-wrap">
            <h1>Every page on Product Partner</h1>
            <p>
              Find any page on the site: our services and solutions, the industries we build for, our case
              studies and the latest from the blog.
            </p>
          </div>
        </section>

        <div className="sm-wrap sm-body">
          {groups.map((group) => (
            <section key={group.title} className="sm-group">
              {group.hub ? (
                <Link className="sm-hub" href={group.hub}>
                  <h2>{group.title}</h2>
                  <span className="sm-hub-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              ) : (
                <h2>{group.title}</h2>
              )}
              <div className="sm-lists">
                {group.lists.map((list) => (
                  <div key={list.eyebrow ?? "list"} className="sm-list">
                    {list.eyebrow ? <span className="sm-eyebrow">{list.eyebrow}</span> : null}
                    <ul>
                      {list.links.map((item) => (
                        <li key={item.href}>
                          <Link href={item.href}>
                            {item.label}
                            <span className="sm-arrow" aria-hidden="true">
                              →
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
      <PageAuthor path={path} />
    </>
  );
}
