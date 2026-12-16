import type { Metadata } from "next";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { JsonLd } from "@/components/seo/JsonLd";
import { notFound } from "next/navigation";
import { BlogPostView, type BlogAuthor } from "@/components/blog/BlogPost";
import { blogStructure } from "@/lib/blog-structure";
import { focusKeywords } from "@/lib/focus-keywords";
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
};

type Named = { name?: string | null };

type PostLinks = {
  author?:
    | (Named & {
        role?: string | null;
        bio?: string | null;
        linkedinUrl?: string | null;
        photo?: Cover | number | null;
      })
    | number
    | null;
  category?: Named | number | null;
  tags?: (Named | number)[] | null;
};

function postLinks(post: PostLinks) {
  const a =
    post.author && typeof post.author === "object" ? post.author : null;
  const photo = a?.photo && typeof a.photo === "object" ? a.photo : null;
  const author: BlogAuthor | null = a?.name?.trim()
    ? {
        name: a.name.trim(),
        role: a.role?.trim() || null,
        bio: a.bio?.trim() || null,
        photoUrl: photo?.url || null,
        photoAlt: photo?.alt || null,
        linkedinUrl: a.linkedinUrl?.trim() || null,
      }
    : null;
  const category =
    post.category && typeof post.category === "object"
      ? post.category.name?.trim() || null
      : null;
  const tags = (post.tags ?? [])
    .map((tag) => (tag && typeof tag === "object" ? tag.name?.trim() : ""))
    .filter((name): name is string => Boolean(name));
  return { author, category, tags };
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
  const links = postLinks(post as unknown as PostLinks);

  const content = (post.content as SerializedEditorState | null) ?? null;
  const { faqs, words, readMinutes } = blogStructure(content);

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
        author: links.author
          ? {
              "@type": "Person",
              name: links.author.name,
              ...(links.author.role ? { jobTitle: links.author.role } : {}),
              ...(links.author.photoUrl
                ? { image: links.author.photoUrl }
                : {}),
              ...(links.author.linkedinUrl
                ? { sameAs: [links.author.linkedinUrl] }
                : {}),
              worksFor: { "@id": "https://productpartner.net/#organization" },
            }
          : {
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
