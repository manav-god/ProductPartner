import { Suspense } from "react";
import {
  BlogCards,
  BlogFilter,
  type BlogCard,
  type BlogCategoryOption,
} from "@/components/blog/BlogFilter";
import { getPublishedPosts } from "@/lib/posts";

type Cover = {
  url?: string | null;
  alt?: string | null;
  width?: number | null;
  height?: number | null;
};

type PostDoc = {
  id: number | string;
  slug: string;
  title: string;
  excerpt?: string | null;
  cardTitle?: string | null;
  cardDescription?: string | null;
  cover?: Cover | number | null;
  category?: { name?: string | null; slug?: string | null } | number | null;
};

function toCard(post: PostDoc): BlogCard {
  const cover = post.cover && typeof post.cover === "object" ? post.cover : null;
  const category =
    post.category && typeof post.category === "object" && post.category.slug && post.category.name?.trim()
      ? { slug: post.category.slug, name: post.category.name.trim() }
      : null;
  return {
    id: post.id,
    slug: post.slug,
    // The card's own text from the admin; the post title and Summary fill in when it is empty.
    title: post.cardTitle?.trim() || post.title,
    description: post.cardDescription?.trim() || post.excerpt?.trim() || null,
    cover: cover ? { url: cover.url, alt: cover.alt, width: cover.width, height: cover.height } : null,
    category,
  };
}

export async function BlogIndex() {
  let posts: BlogCard[] = [];

  try {
    posts = ((await getPublishedPosts()) as unknown as PostDoc[]).map(toCard);
  } catch {
    posts = [];
  }

  // Only categories that have a published post get a button.
  const categories: BlogCategoryOption[] = [
    ...new Map(
      posts.flatMap((post) => (post.category ? [[post.category.slug, post.category] as const] : [])),
    ).values(),
  ].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="blog-page">
      <section className="blog-hero">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
          <span className="blog-eyebrow">Blog</span>
          <h1>What we&apos;re building and learning</h1>
          <p className="blog-lead">
            Notes from product partnerships: how we decide, what we ship, and
            what we leave out.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1400px] px-5 py-[50px] sm:p-[50px]">
        {posts.length === 0 ? (
          <p className="blog-empty">
            No posts yet. Publish one from the admin and it will show up here.
          </p>
        ) : categories.length === 0 ? (
          <BlogCards posts={posts} />
        ) : (
          <Suspense fallback={<BlogCards posts={posts} />}>
            <BlogFilter posts={posts} categories={categories} />
          </Suspense>
        )}
      </div>
    </div>
  );
}
