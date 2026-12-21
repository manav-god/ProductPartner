import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublishedCaseStudies } from "@/lib/get-case-studies";
import { offeringPages } from "@/lib/offering-pages";
import { resolvePageSeo, withAdminSeo } from "@/lib/page-seo";
import { getPublishedPosts } from "@/lib/posts";
import { pageGraph } from "@/lib/schema";
import { seoPages } from "@/lib/seo-pages";
import { pageUrl } from "@/lib/site-url";
import "@/app/(site)/product-development/product-development.css";
import "./sitemap.css";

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
type SitemapGroup = { title: string; links: SitemapLink[]; hub?: SitemapLink };

const labelFor = (href: string) =>
  seoPages.find((page) => page.path === href)?.label ?? href;
const link = (href: string): SitemapLink => ({ label: labelFor(href), href });
const byLabel = (a: SitemapLink, b: SitemapLink) => a.label.localeCompare(b.label);

const industryHubs = [
  "/sports-tech",
  "/healthcare-technology",
  "/logistics-transportation-technology",
  "/ecommerce",
];

/** Groups every page from the Page SEO list, so a new page always shows up here (under "More pages" if no group fits). */
function buildGroups(): SitemapGroup[] {
  const used = new Set<string>();
  const take = (href: string) => {
    used.add(href);
    return link(href);
  };

  const main = ["/", "/work", "/blog", "/contact"].map(take);
  const services = ["/product-development", "/product-management", "/product-marketing"].map(take);
  const solutions = offeringPages.map((page) => take(`/${page.slug}`)).sort(byLabel);
  const industries: SitemapGroup[] = industryHubs.map((hub) => ({
    title: labelFor(hub),
    hub: take(hub),
    links: seoPages
      .filter((page) => page.path.startsWith(`${hub}/`))
      .map((page) => take(page.path))
      .sort(byLabel),
  }));
  const company = ["/privacy", "/terms", path].map(take);
  const more = seoPages.filter((page) => !used.has(page.path)).map((page) => link(page.path));

  return [
    { title: "Main pages", links: main },
    { title: "Services", links: services },
    { title: "Solutions", links: solutions },
    ...industries,
    ...(more.length ? [{ title: "More pages", links: more }] : []),
    { title: "Company", links: company },
  ];
}

async function getCaseStudyLinks(): Promise<SitemapLink[]> {
  try {
    const studies = await getPublishedCaseStudies();
    return studies.map((study) => ({
      label: study.title || study.slug,
      href: `/work/${study.slug}`,
    }));
  } catch {
    return [];
  }
}

async function getPostLinks(): Promise<SitemapLink[]> {
  try {
    const docs = await getPublishedPosts();
    return docs.flatMap((post) => {
      const { slug, title: postTitle } = post as { slug?: unknown; title?: unknown };
      if (typeof slug !== "string" || !slug) return [];
      return [{ label: typeof postTitle === "string" && postTitle ? postTitle : slug, href: `/blog/${slug}` }];
    });
  } catch {
    return [];
  }
}

function LinkList({ links }: { links: SitemapLink[] }) {
  return (
    <ul className="sitemap-list">
      {links.map((item) => (
        <li key={item.href}>
          <Link href={item.href}>{item.label}</Link>
        </li>
      ))}
    </ul>
  );
}

export default async function SitemapPage() {
  const seo = await resolvePageSeo(path);
  const [caseStudies, posts] = await Promise.all([getCaseStudyLinks(), getPostLinks()]);
  const groups = buildGroups();
  const industryTitles = new Set(industryHubs.map(labelFor));
  const before = groups.filter((group) => !industryTitles.has(group.title) && group.title !== "Company");
  const industries = groups.filter((group) => industryTitles.has(group.title));
  const after = groups.filter((group) => group.title === "Company");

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
      <div className="pd-page sitemap-page">
        <main id="main-content">
          <section className="pd-hero">
            <div className="mx-auto w-full max-w-[1400px] p-[50px]">
              <span className="pd-eyebrow">Sitemap</span>
              <h1>Every page on Product Partner</h1>
              <p className="pd-lead">
                Find any page on the site: our services and solutions, the industries we build for, our case
                studies and the latest from the blog.
              </p>
            </div>
          </section>

          <section className="pd-section">
            <div className="mx-auto w-full max-w-[1400px] p-[50px]">
              <div className="sitemap-grid">
                {before.map((group) => (
                  <article key={group.title} className="sitemap-card">
                    <h2>{group.title}</h2>
                    <LinkList links={group.links} />
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="pd-section">
            <div className="mx-auto w-full max-w-[1400px] p-[50px] sitemap-block">
              <span className="pd-eyebrow">Industries</span>
              <div className="sitemap-grid">
                {industries.map((group) => (
                  <article key={group.title} className="sitemap-card">
                    <h2>
                      {group.hub ? <Link href={group.hub.href}>{group.title}</Link> : group.title}
                    </h2>
                    <LinkList links={group.links} />
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="pd-section">
            <div className="mx-auto w-full max-w-[1400px] p-[50px] sitemap-block">
              <div className="sitemap-grid">
                {caseStudies.length ? (
                  <article className="sitemap-card">
                    <h2>
                      <Link href="/work">Case studies</Link>
                    </h2>
                    <LinkList links={caseStudies} />
                  </article>
                ) : null}
                {posts.length ? (
                  <article className="sitemap-card">
                    <h2>
                      <Link href="/blog">Blog posts</Link>
                    </h2>
                    <LinkList links={posts} />
                  </article>
                ) : null}
                {after.map((group) => (
                  <article key={group.title} className="sitemap-card">
                    <h2>{group.title}</h2>
                    <LinkList links={group.links} />
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
