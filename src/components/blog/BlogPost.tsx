import { createElement } from "react";
import Link from "next/link";
import { RichText } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { ArrowRight } from "@/components/icons";
import {
  BlogButton,
  BlogImage,
  type BlogButtonFields,
  type BlogImageFields,
} from "@/components/blog/BlogBlocks";
import {
  contentsFromLexical,
  plainHeading,
  uniqueHeadingId,
} from "@/lib/blog-headings";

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

function formatPublished(value?: string | null) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function BlogPostView({
  title,
  excerpt,
  cover,
  content,
  publishedAt,
  author,
  category,
  tags = [],
}: {
  title: string;
  excerpt?: string | null;
  cover?: Cover | null;
  content?: SerializedEditorState | null;
  publishedAt?: string | null;
  author?: BlogAuthor | null;
  category?: string | null;
  tags?: string[];
}) {
  const contents = contentsFromLexical(content ?? null);
  const published = formatPublished(publishedAt);
  const seenHeadings = new Map<string, number>();

  return (
    <article className="blog-page blog-article">
      <div className="blog-article-hero">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <Link href="/blog" className="blog-back">
            <ArrowRight className="h-3.5 w-3.5 rotate-180" />
            Blog
          </Link>
          {category ? <p className="blog-category">{category}</p> : null}
          <h1>{title}</h1>
          <p className="blog-byline">
            <span>{author?.name || "Product Partner"}</span>
            {published ? (
              <>
                <span aria-hidden="true"> · </span>
                <time dateTime={publishedAt ?? undefined}>{published}</time>
              </>
            ) : null}
          </p>
          {excerpt ? <p className="blog-dek">{excerpt}</p> : null}
          {tags.length > 0 ? (
            <ul className="blog-tags" aria-label="Tags">
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          ) : null}
          {cover?.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={cover.url}
              alt={cover.alt || ""}
              width={cover.width ?? undefined}
              height={cover.height ?? undefined}
              fetchPriority="high"
              className="blog-cover"
            />
          ) : null}

          <div className="blog-layout">
            {contents.length > 0 ? (
              <nav className="blog-contents" aria-label="Contents">
                <p>Contents</p>
                <ol>
                  {contents.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>{item.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}

            <div className="blog-main">
              {content ? (
                <div className="blog-prose">
                  <RichText
                    data={content}
                    converters={({ defaultConverters }) => ({
                      ...defaultConverters,
                      blocks: {
                        blogImage: ({ node }: { node: { fields: unknown } }) => (
                          <BlogImage
                            fields={node.fields as BlogImageFields}
                          />
                        ),
                        blogButton: ({ node }: { node: { fields: unknown } }) => (
                          <BlogButton
                            fields={node.fields as BlogButtonFields}
                          />
                        ),
                      },
                      heading: ({ node, nodesToJSX }) => {
                        const tag = headingTags.has(node.tag) ? node.tag : "h2";
                        const text = plainHeading(node);
                        const id =
                          tag === "h2" && text
                            ? uniqueHeadingId(text, seenHeadings)
                            : undefined;
                        return createElement(
                          tag,
                          { id },
                          nodesToJSX({ nodes: node.children }),
                        );
                      },
                      table: ({ node, nodesToJSX }) => (
                        <div className="lexical-table-container">
                          <table className="lexical-table">
                            <tbody>
                              {nodesToJSX({ nodes: node.children })}
                            </tbody>
                          </table>
                        </div>
                      ),
                      tablerow: ({ node, nodesToJSX }) => (
                        <tr>{nodesToJSX({ nodes: node.children })}</tr>
                      ),
                      tablecell: ({ node, nodesToJSX }) => {
                        const Tag = node.headerState > 0 ? "th" : "td";
                        return (
                          <Tag
                            colSpan={
                              node.colSpan > 1 ? node.colSpan : undefined
                            }
                            rowSpan={
                              node.rowSpan > 1 ? node.rowSpan : undefined
                            }
                          >
                            {nodesToJSX({ nodes: node.children })}
                          </Tag>
                        );
                      },
                    })}
                  />
                </div>
              ) : null}

              {author ? (
                <aside className="blog-author" aria-label="About the author">
                  {author.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={author.photoUrl}
                      alt={author.photoAlt || author.name}
                      className="blog-author-photo"
                      width={72}
                      height={72}
                    />
                  ) : null}
                  <div>
                    <p className="blog-author-label">Written by</p>
                    <p className="blog-author-name">{author.name}</p>
                    {author.role ? (
                      <p className="blog-author-role">{author.role}</p>
                    ) : null}
                    {author.bio ? (
                      <p className="blog-author-bio">{author.bio}</p>
                    ) : null}
                    {author.linkedinUrl ? (
                      <a
                        href={author.linkedinUrl}
                        className="blog-author-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        LinkedIn
                      </a>
                    ) : null}
                  </div>
                </aside>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
