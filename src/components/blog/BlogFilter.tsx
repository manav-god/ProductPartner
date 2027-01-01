"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CmsImage } from "@/components/blog/CmsImage";
import { ArrowRight } from "@/components/icons";

export type BlogCategoryOption = { slug: string; name: string };

export type BlogCard = {
  id: number | string;
  slug: string;
  title: string;
  description?: string | null;
  cover?: { url?: string | null; alt?: string | null; width?: number | null; height?: number | null } | null;
  category?: BlogCategoryOption | null;
};

/** The post cards, without filter buttons. Also shown while the filter reads the address. */
export function BlogCards({ posts }: { posts: BlogCard[] }) {
  return (
    <div className="blog-grid">
      {posts.map((post, index) => (
        <Link key={post.id} href={`/blog/${post.slug}`} className="blog-card">
          {post.cover?.url ? (
            <div className="blog-card-media">
              <CmsImage
                src={post.cover.url}
                alt={post.cover.alt || ""}
                width={post.cover.width}
                height={post.cover.height}
                sizes="(max-width: 767px) 100vw, (max-width: 1400px) 50vw, 645px"
                loading={index < 3 ? "eager" : "lazy"}
              />
            </div>
          ) : null}
          <div className="blog-card-body">
            {post.category ? <span className="blog-card-category">{post.category.name}</span> : null}
            <h2>{post.title}</h2>
            {post.description ? <p>{post.description}</p> : null}
            <span className="blog-card-more">
              Read article
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** Category buttons above the cards. The choice is kept in the address (?category=...), so a filtered list can be shared. */
export function BlogFilter({ posts, categories }: { posts: BlogCard[]; categories: BlogCategoryOption[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const wanted = searchParams.get("category");
  const active = categories.some((category) => category.slug === wanted) ? wanted : null;
  const shown = active ? posts.filter((post) => post.category?.slug === active) : posts;

  const choose = (slug: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (slug) params.set("category", slug);
    else params.delete("category");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return (
    <>
      <div className="blog-filter" role="group" aria-label="Filter posts by category">
        <button
          type="button"
          className={active === null ? "is-active" : undefined}
          aria-pressed={active === null}
          onClick={() => choose(null)}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category.slug}
            type="button"
            className={active === category.slug ? "is-active" : undefined}
            aria-pressed={active === category.slug}
            onClick={() => choose(category.slug)}
          >
            {category.name}
          </button>
        ))}
      </div>
      <BlogCards posts={shown} />
    </>
  );
}
