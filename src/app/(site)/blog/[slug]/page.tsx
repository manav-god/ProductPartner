import type { Metadata } from "next";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { JsonLd } from "@/components/seo/JsonLd";
import { notFound } from "next/navigation";
import { BlogPostView } from "@/components/blog/BlogPost";
import { focusKeywords } from "@/lib/focus-keywords";
import { getPublishedPost } from "@/lib/posts";
import { pageUrl } from "@/lib/schema";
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
};

function postSeo(post: PostSeo) {
  const title = post.metaTitle?.trim() || `${post.title} | Product Partner`;
  const description =
    post.metaDescription?.trim() || post.excerpt?.trim() || undefined;
  const keywords = focusKeywords(
    (post.focusKeywords ?? []).map((row) => row.phrase),
  );
  return { title, description, keywords };
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params;

  try {
    const post = await getPublishedPost(slug);
    if (!post) return { title: { absolute: "Blog | Product Partner" } };

    const cover =
      post.cover && typeof post.cover === "object" ? post.cover : null;
    const { title, description, keywords } = postSeo(post as unknown as PostSeo);

    return {
      title: { absolute: title },
      description,
      ...(keywords.length > 0 ? { keywords } : {}),
      alternates: {
        canonical: `https://productpartner.net/blog/${post.slug}/`,
      },
      openGraph: {
        type: "article",
        siteName: "Product Partner",
        title,
        description,
        url: `https://productpartner.net/blog/${post.slug}/`,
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
        datePublished: post.createdAt,
        dateModified: post.updatedAt,
        inLanguage: "en-US",
        author: {
          "@type": "Organization",
          name: "Product Partner",
          url: "https://productpartner.net/",
        },
        publisher: { "@id": "https://productpartner.net/#organization" },
        mainEntityOfPage: { "@id": `${url}#webpage` },
        isPartOf: { "@id": "https://productpartner.net/#website" },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: seo.title,
        description: seo.description,
        isPartOf: { "@id": "https://productpartner.net/#website" },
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
            item: "https://productpartner.net/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: "https://productpartner.net/blog/",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <BlogPostView
      title={post.title}
      excerpt={post.excerpt}
      cover={cover}
      content={(post.content as SerializedEditorState | null) ?? null}
      publishedAt={post.createdAt}
    />
    </>
  );
}
