import type { Metadata } from "next";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { JsonLd } from "@/components/seo/JsonLd";
import { notFound } from "next/navigation";
import { BlogPostView } from "@/components/blog/BlogPost";
import { authorOf, personNode, type AuthorDoc } from "@/lib/author";
import { blogStructure } from "@/lib/blog-structure";
import { canonicalUrlOf } from "@/lib/canonical-url";
import { focusKeywords } from "@/lib/focus-keywords";
import { personSchemaOf } from "@/lib/person-schema";
import { getPublishedPost } from "@/lib/posts";
import { faqEntities, pageUrl } from "@/lib/schema";
import "../blog.css";

export const revalidate = 60;

type Args = {
  params: Promise<{
    slug: string;
  }>;
};

type Cover = {
  url?: string | null;
  alt?: string | null;
};

type PostSeo = {
  title: string;
  excerpt?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  focusKeywords?: { phrase?: string | null }[] | null;
  canonicalUrl?: string | null;
};

type PostLinks = {
  author?: AuthorDoc | number | null;
  category?: { name?: string | null } | number | null;
};

function postLinks(post: PostLinks) {
  const author = authorOf(post.author);
  const category =
    post.category && typeof post.category === "object"
      ? post.category.name?.trim() || null
      : null;
  return { author, category };
}

function keyTakeawaysOf(post: unknown) {
  const rows = (post as { keyTakeaways?: { point?: string | null }[] | null }).keyTakeaways ?? [];
  return rows.map((row) => row?.point?.trim() ?? "").filter(Boolean);
}

function postSeo(post: PostSeo) {
  const title = post.metaTitle?.trim() || `${post.title} | Product Partner`;
  const description =
    post.metaDescription?.trim() || post.excerpt?.trim() || undefined;
  const keywords = focusKeywords(
    (post.focusKeywords ?? []).map((row) => row.phrase),
  );
  const canonical = canonicalUrlOf(post.canonicalUrl);
  return { title, description, keywords, canonical };
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params;

  try {
    const post = await getPublishedPost(slug);
    if (!post) return { title: { absolute: "Blog | Product Partner" } };

    const cover =
      post.cover && typeof post.cover === "object" ? post.cover : null;
    const seo = postSeo(post as unknown as PostSeo);
    const { title, description, keywords } = seo;
    const canonical = seo.canonical ?? pageUrl(`/blog/${post.slug}`);

    return {
      title: { absolute: title },
      description,
      ...(keywords.length > 0 ? { keywords } : {}),
      alternates: {
        canonical,
      },
      openGraph: {
        type: "article",
        siteName: "Product Partner",
        title,
        description,
        url: canonical,
        images: cover?.url ? [{ url: cover.url, alt: cover.alt || post.title }] : undefined,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  } catch {
    return { title: { absolute: "Blog | Product Partner" } };
  }
}

export default async function BlogPostPage({ params }: Args) {
  const { slug } = await params;

  let post: Awaited<ReturnType<typeof getPublishedPost>> | null = null;

  try {
    post = await getPublishedPost(slug);
  } catch {
    post = null;
  }

  if (!post) notFound();

  const cover =
    post.cover && typeof post.cover === "object" ? (post.cover as Cover) : null;
  const url = pageUrl(`/blog/${post.slug}`);
  const seo = postSeo(post as unknown as PostSeo);
  const links = postLinks(post as unknown as PostLinks);

  const content = (post.content as SerializedEditorState | null) ?? null;
  const { faqs, words, readMinutes } = blogStructure(content);

  // The Person schema pasted on the post wins; otherwise it is built from the post's author.
  const ownPerson = personSchemaOf((post as { personSchema?: string | null }).personSchema);
  const person = ownPerson
    ? { "@id": `${url}#author`, ...ownPerson }
    : links.author
      ? personNode(links.author, url)
      : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: seo.description,
        ...(seo.keywords.length > 0
          ? { keywords: seo.keywords.join(", ") }
          : {}),
        ...(seo.keywords[0]
          ? { about: { "@type": "Thing", name: seo.keywords[0] } }
          : {}),
        image: cover?.url || undefined,
        url,
        datePublished: post.createdAt,
        dateModified: post.updatedAt,
        inLanguage: "en-US",
        ...(words > 0 ? { wordCount: words } : {}),
        timeRequired: `PT${readMinutes}M`,
        ...(links.category ? { articleSection: links.category } : {}),
        author: person
          ? { "@type": "Person", "@id": person["@id"], name: person.name }
          : {
              "@type": "Organization",
              name: "Product Partner",
              url: "https://www.productpartner.net/",
            },
        publisher: { "@id": "https://www.productpartner.net/#organization" },
        mainEntityOfPage: { "@id": `${url}#webpage` },
        isPartOf: { "@id": "https://www.productpartner.net/#website" },
      },
      ...(person ? [person] : []),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: seo.title,
        description: seo.description,
        isPartOf: { "@id": "https://www.productpartner.net/#website" },
        mainEntity: { "@id": `${url}#article` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.productpartner.net/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: "https://www.productpartner.net/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: url,
          },
        ],
      },
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              url,
              isPartOf: { "@id": `${url}#webpage` },
              mainEntity: faqEntities(faqs),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <BlogPostView
        title={post.title}
        metaTitle={(post as { metaTitle?: string | null }).metaTitle}
        metaDescription={(post as { metaDescription?: string | null }).metaDescription}
        keyTakeaways={keyTakeawaysOf(post)}
        slug={post.slug}
        views={Number((post as { views?: number | null }).views) || 0}
        summary={post.excerpt}
        url={url}
        cover={cover}
        content={content}
        publishedAt={post.createdAt}
        updatedAt={post.updatedAt}
        author={links.author}
      />
    </>
  );
}
