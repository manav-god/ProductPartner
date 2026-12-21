import { createElement } from "react";
import Link from "next/link";
import { RichText } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { ChevronRight, LinkedInIcon } from "@/components/icons";
import {
  BlogButton,
  BlogCta,
  BlogImage,
  type BlogButtonFields,
  type BlogCtaFields,
  type BlogImageFields,
} from "@/components/blog/BlogBlocks";
import {
  AuthorCard,
  ContentsNav,
  ReadingProgress,
  ShareButton,
  ViewCount,
} from "@/components/blog/BlogPostClient";
import { FaqList } from "@/components/services/SmoothFaq";
import { plainHeading, uniqueHeadingId } from "@/lib/blog-headings";
import { blogStructure } from "@/lib/blog-structure";

type Cover = {
  url?: string | null;
  alt?: string | null;
  width?: number | null;
  height?: number | null;
};

export type BlogAuthor = {
  name: string;
  role?: string | null;
  bio?: string | null;
  photoUrl?: string | null;
  photoAlt?: string | null;
  linkedinUrl?: string | null;
};

const headingTags = new Set(["h1", "h2", "h3", "h4", "h5", "h6"]);
const articleId = "blog-article-body";
// Google's "preferred sources" page for this site, the reference's "Add to favorites" button.
const preferredSourceUrl = "https://www.google.com/preferences/source?q=productpartner.net";

function formatDate(value?: string | null) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <rect x="2.5" y="3.5" width="11" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M5.5 9.5h1M7.5 9.5h1M9.5 9.5h1" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M8 4.2C6.8 3.3 5 3 2.5 3v9.2c2.5 0 4.3.3 5.5 1.2 1.2-.9 3-1.2 5.5-1.2V3c-2.5 0-4.3.3-5.5 1.2zM8 4.2v9.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true">
      <path d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z" fill="#4285F4" />
      <path d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z" fill="#34A853" />
      <path d="M3.97 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.29-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.05l3.01-2.33z" fill="#FBBC05" />
      <path d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z" fill="#EA4335" />
    </svg>
  );
}

function PostRichText({
  data,
  headingIds,
  seenHeadings = new Map<string, number>(),
}: {
  data: SerializedEditorState;
  headingIds: boolean;
  /** Shared when one post is drawn in parts, so heading ids stay the same as the contents list's. */
  seenHeadings?: Map<string, number>;
}) {
  return (
    <RichText
      data={data}
      converters={({ defaultConverters }) => ({
        ...defaultConverters,
        blocks: {
          blogImage: ({ node }: { node: { fields: unknown } }) => (
            <BlogImage fields={node.fields as BlogImageFields} />
          ),
          blogButton: ({ node }: { node: { fields: unknown } }) => (
            <BlogButton fields={node.fields as BlogButtonFields} />
          ),
          blogCta: ({ node }: { node: { fields: unknown } }) => <BlogCta fields={node.fields as BlogCtaFields} />,
        },
        // Blank lines typed between paragraphs add no space of their own; the layout spaces the text.
        paragraph: ({ node, nodesToJSX }) => {
          const children = (node.children ?? []) as { type?: string; text?: string }[];
          const blank = children.every(
            (child) => child.type === "linebreak" || (child.type === "text" && !child.text?.trim()),
          );
          if (blank) return null;
          return <p>{nodesToJSX({ nodes: node.children })}</p>;
        },
        heading: ({ node, nodesToJSX }) => {
          const tag = headingTags.has(node.tag) ? node.tag : "h2";
          const text = plainHeading(node);
          const id = headingIds && tag === "h2" && text ? uniqueHeadingId(text, seenHeadings) : undefined;
          return createElement(tag, { id }, nodesToJSX({ nodes: node.children }));
        },
        table: ({ node, nodesToJSX }) => (
          <div className="lexical-table-container">
            <table className="lexical-table">
              <tbody>{nodesToJSX({ nodes: node.children })}</tbody>
            </table>
          </div>
        ),
        tablerow: ({ node, nodesToJSX }) => <tr>{nodesToJSX({ nodes: node.children })}</tr>,
        tablecell: ({ node, nodesToJSX }) => {
          const Tag = node.headerState > 0 ? "th" : "td";
          return (
            <Tag
              colSpan={node.colSpan > 1 ? node.colSpan : undefined}
              rowSpan={node.rowSpan > 1 ? node.rowSpan : undefined}
            >
              {nodesToJSX({ nodes: node.children })}
            </Tag>
          );
        },
      })}
    />
  );
}

type BodyNode = { type?: string; tag?: string };

/**
 * The post in two parts around the Summary box: the first section, then the rest. A section starts at the
 * top of the post and at each H2, so the box sits at the start of the second section.
 */
function splitAtSecondSection(body: SerializedEditorState): [SerializedEditorState, SerializedEditorState | null] {
  const children = ((body.root as { children?: BodyNode[] }).children ?? []) as BodyNode[];
  const isH2 = (node: BodyNode) => node.type === "heading" && node.tag === "h2";
  const at = children.findIndex((node, index) => index > 0 && isH2(node));
  if (at < 0) return [body, null];
  const part = (nodes: BodyNode[]) =>
    ({ ...body, root: { ...body.root, children: nodes } }) as unknown as SerializedEditorState;
  return [part(children.slice(0, at)), part(children.slice(at))];
}

export function BlogPostView({
  title,
  metaTitle,
  metaDescription,
  keyTakeaways = [],
  slug,
  views = 0,
  summary,
  url,
  cover,
  content,
  publishedAt,
  updatedAt,
  author,
}: {
  title: string;
  /** The post's Meta title: the heading at the top of the post when set (else the title). */
  metaTitle?: string | null;
  /** The post's Meta description, shown under the heading. */
  metaDescription?: string | null;
  /** Points from the post's Key Takeaways field in the admin. */
  keyTakeaways?: string[];
  slug: string;
  /** The saved view count; the page adds the reader's own view. */
  views?: number;
  /** The post's Summary (saved as "excerpt"), shown in the Summary box at the start of the second section. */
  summary?: string | null;
  url: string;
  cover?: Cover | null;
  content?: SerializedEditorState | null;
  publishedAt?: string | null;
  updatedAt?: string | null;
  author?: BlogAuthor | null;
}) {
  const structure = blogStructure(content ?? null);
  const { body, faqs, contents, readMinutes } = structure;
  // The admin's Key Takeaways field comes first; older posts can still use a "Key Takeaways" list in the content.
  const takeaways = keyTakeaways.length > 0 ? keyTakeaways : structure.takeaways;
  const heading = metaTitle?.trim() || title;
  const description = metaDescription?.trim();
  const summaryText = summary?.trim();
  const [firstPart, restPart] = body ? splitAtSecondSection(body) : [null, null];
  const seenHeadings = new Map<string, number>();
  const summaryBox = summaryText ? (
    <aside className="bp-summary" aria-label="Summary">
      <p className="bp-summary-label">Summary</p>
      <p className="bp-summary-text">{summaryText}</p>
    </aside>
  ) : null;
  const published = formatDate(publishedAt);
  const updated = formatDate(updatedAt);
  const writer: BlogAuthor = author ?? {
    name: "Product Partner",
    photoUrl: "/icon-192.png",
    photoAlt: "Product Partner",
  };

  return (
    <article className="blog-page bp">
      <ReadingProgress targetId={articleId} />

      <header className="bp-head">
        <div className="bp-container">
          <nav className="bp-crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
                <ChevronRight className="bp-crumb-chevron" aria-hidden="true" />
              </li>
              <li>
                <Link href="/blog">Blog</Link>
                <ChevronRight className="bp-crumb-chevron" aria-hidden="true" />
              </li>
            </ol>
          </nav>

          <AuthorCard
            name={writer.name}
            role={writer.role}
            bio={writer.bio}
            photo={
              writer.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={writer.photoUrl} alt={writer.photoAlt || writer.name} width={67} height={67} />
              ) : (
                <span className="bp-avatar-initial" aria-hidden="true">
                  {writer.name.charAt(0)}
                </span>
              )
            }
            linkedin={
              writer.linkedinUrl ? (
                <a
                  href={writer.linkedinUrl}
                  className="bp-author-linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${writer.name} on LinkedIn`}
                >
                  <LinkedInIcon className="h-3 w-3" />
                </a>
              ) : null
            }
          />

          <h1 className="bp-title">{heading}</h1>
          {description ? <p className="bp-description">{description}</p> : null}

          <ul className="bp-meta" aria-label="About this article">
            {updated ? (
              <li>
                <span className="bp-meta-icon">
                  <CalendarIcon />
                </span>
                <span>
                  Last Updated: <time dateTime={updatedAt ?? undefined}>{updated}</time>
                </span>
              </li>
            ) : null}
            {published ? (
              <li>
                <span className="bp-meta-icon">
                  <CalendarIcon />
                </span>
                <time dateTime={publishedAt ?? undefined}>{published}</time>
              </li>
            ) : null}
            <li aria-label="Views">
              <span className="bp-meta-icon">
                <EyeIcon />
              </span>
              <ViewCount slug={slug} initial={views} />
            </li>
            <li>
              <span className="bp-meta-icon">
                <BookIcon />
              </span>
              <span>{readMinutes} min. Read</span>
            </li>
            <li>
              <ShareButton url={url} title={title} />
            </li>
          </ul>

          {cover?.url || takeaways.length > 0 ? (
            <div className={`bp-banner${takeaways.length > 0 && cover?.url ? "" : " is-single"}`}>
              {cover?.url ? (
                <div className="bp-banner-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cover.url}
                    alt={cover.alt || ""}
                    width={cover.width ?? undefined}
                    height={cover.height ?? undefined}
                    fetchPriority="high"
                  />
                </div>
              ) : null}
              {takeaways.length > 0 ? (
                <aside className="bp-takeaways" aria-label="Key takeaways">
                  <p className="bp-takeaways-title">
                    <span>Key Takeaways</span>
                  </p>
                  <ul>
                    {takeaways.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </aside>
              ) : null}
            </div>
          ) : null}
        </div>
      </header>

      <div className="bp-container">
        <div className={`bp-row${contents.length > 0 ? "" : " no-toc"}`}>
          <div className="bp-side">
            <div className="bp-side-stack">
              {contents.length > 0 ? <ContentsNav items={contents} /> : null}
              <a className="bp-favorite" href={preferredSourceUrl} target="_blank" rel="noopener noreferrer">
                <GoogleIcon />
                <span>Add to favorites</span>
              </a>
            </div>
          </div>

          <div id={articleId} className="bp-main blog-prose">
            {firstPart ? <PostRichText data={firstPart} headingIds seenHeadings={seenHeadings} /> : null}
            {summaryBox}
            {restPart ? <PostRichText data={restPart} headingIds seenHeadings={seenHeadings} /> : null}
          </div>
        </div>
      </div>

      {faqs.length > 0 ? (
        // The same FAQ section as the rest of the site: heading on the left, one question open at a time.
        <section className="bg-white" aria-labelledby="bp-faq-title">
          <div className="mx-auto grid w-full max-w-[1400px] gap-8 px-5 py-[50px] sm:gap-10 sm:p-[50px] xl:grid-cols-[minmax(0,420px)_minmax(0,594px)] xl:justify-between">
            <h2
              id="bp-faq-title"
              className="text-[32px] leading-[1.12] font-semibold tracking-[-0.045em] sm:text-[40px] sm:leading-[1.05] md:text-[48px] lg:text-[52px]"
            >
              Frequently Asked Questions
            </h2>
            <div>
              <FaqList
                faqs={faqs}
                answerClassName="mt-3 max-w-[40ch] text-[15px] leading-6 text-[#45433f]"
              />
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}
