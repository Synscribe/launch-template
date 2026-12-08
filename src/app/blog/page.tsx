import { SearchIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { getBlogPosts, isWispConfigured } from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo";

import { BlogPagination } from "./_components/blog-pagination";
import { FeaturedPost } from "./_components/featured-post";
import { PostCard } from "./_components/post-card";
import {
  BLOG_FEATURED,
  BLOG_FILTERS,
  getBlogFilter,
  labelForBlogTags,
  splitFeaturedPosts,
} from "./blog.config";
import styles from "./blog.module.css";

type BlogSearchParams = {
  category?: string | string[];
  page?: string | string[];
  query?: string | string[];
};

type BlogPageProps = {
  searchParams: Promise<BlogSearchParams>;
};

type BlogViewState = {
  category: string;
  page: number;
  query: string;
  selectedFilter: ReturnType<typeof getBlogFilter>;
  tag: string | null;
};

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Website Optimization for AI Agents Blog",
    description:
      "Website optimization for AI agents: practical guides to agent-ready content, technical SEO, structured data, accessibility, analytics, and site launches.",
    path: "/blog",
  }),
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": "/feed.xml" },
  },
};

function firstValue(value?: string | string[]): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function filterHref(category: string, query: string): string {
  const params = new URLSearchParams();
  if (category !== "all") params.set("category", category);
  if (query) params.set("query", query);
  const suffix = params.toString();
  return suffix ? `/blog?${suffix}` : "/blog";
}

function getBlogViewState(rawParams: BlogSearchParams): BlogViewState {
  const requestedPage = Number.parseInt(firstValue(rawParams.page), 10);
  const page =
    Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const query = firstValue(rawParams.query).trim().slice(0, 120);
  const selectedFilter = getBlogFilter(firstValue(rawParams.category));
  const category = selectedFilter?.value ?? "all";
  const tag = selectedFilter?.tag ?? null;

  return { category, page, query, selectedFilter, tag };
}

async function BlogResults({ view }: { view: BlogViewState }) {
  const { category, page, query, selectedFilter, tag } = view;
  const showFeatured = page === 1 && category === "all" && !query;

  if (!isWispConfigured) {
    return (
      <div className="rounded-2xl border border-ink/10 bg-paper px-6 py-10 sm:px-10">
        <h2 className="text-2xl font-semibold tracking-tight">
          Connect the publication
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-ink-muted">
          Set <code>WISP_BLOG_ID</code> to load articles from Wisp. The blog is
          included by default and can be deleted when a project does not need
          it.
        </p>
      </div>
    );
  }

  const [gridOutcome, featuredOutcome] = await Promise.allSettled([
    getBlogPosts({ page, query: query || null, tag }),
    showFeatured
      ? getBlogPosts({
          page: 1,
          tag: BLOG_FEATURED.tag,
          limit: BLOG_FEATURED.limit,
        })
      : Promise.resolve(null),
  ]);

  if (gridOutcome.status === "rejected") {
    return (
      <div className="rounded-2xl border border-ink/10 bg-paper px-6 py-10 sm:px-10">
        <h2 className="text-2xl font-semibold tracking-tight">
          Articles are temporarily unavailable
        </h2>
        <p className="mt-3 text-ink-muted">
          Please check back in a little while.
        </p>
      </div>
    );
  }

  const result = gridOutcome.value;
  const featuredLayout = splitFeaturedPosts(
    featuredOutcome.status === "fulfilled"
      ? (featuredOutcome.value?.posts ?? [])
      : [],
  );
  const hero = featuredLayout.hero;
  const featuredPosts = featuredLayout.supporting;
  const pinnedSlugs = new Set([
    ...(hero ? [hero.slug] : []),
    ...featuredPosts.map((post) => post.slug),
  ]);
  const posts = showFeatured
    ? result.posts.filter((post) => !pinnedSlugs.has(post.slug))
    : result.posts;
  const clearSearchHref = filterHref(category, "");

  return (
    <>
      {showFeatured && (hero || featuredPosts.length > 0) ? (
        <section aria-label="Featured articles" className="mb-16 sm:mb-20">
          {hero ? (
            <FeaturedPost post={hero} label={labelForBlogTags(hero.tags)} />
          ) : null}

          {featuredPosts.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  label={labelForBlogTags(post.tags)}
                  post={post}
                />
              ))}
            </div>
          ) : null}
        </section>
      ) : null}

      {BLOG_FILTERS.length > 0 ? (
        <nav aria-label="Filter articles by tag" className="mb-9">
          <ul className="flex flex-wrap gap-3">
            <li>
              <Link
                aria-current={category === "all" ? "page" : undefined}
                className={buttonVariants({
                  variant: category === "all" ? "default" : "outline",
                  className:
                    "h-auto rounded-full bg-paper px-4 py-2 text-sm aria-[current=page]:bg-ink aria-[current=page]:text-paper",
                })}
                href={filterHref("all", query)}
              >
                All
              </Link>
            </li>
            {BLOG_FILTERS.map((filter) => (
              <li key={filter.value}>
                <Link
                  aria-current={category === filter.value ? "page" : undefined}
                  className={buttonVariants({
                    variant: category === filter.value ? "default" : "outline",
                    className:
                      "h-auto rounded-full bg-paper px-4 py-2 text-sm aria-[current=page]:bg-ink aria-[current=page]:text-paper",
                  })}
                  href={filterHref(filter.value, query)}
                >
                  {filter.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      {query || category !== "all" ? (
        <div
          className="mb-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-muted"
          aria-live="polite"
        >
          <p>
            {result.pagination.totalPosts} result
            {result.pagination.totalPosts === 1 ? "" : "s"}
            {query ? ` for “${query}”` : ""}
            {selectedFilter ? ` in ${selectedFilter.label}` : ""}
          </p>
          {query ? (
            <Link
              className="font-semibold text-signal-strong"
              href={clearSearchHref}
            >
              Clear search
            </Link>
          ) : null}
        </div>
      ) : null}

      {posts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              label={labelForBlogTags(post.tags)}
              post={post}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-ink/10 bg-paper px-6 py-10 sm:px-10">
          <h2 className="text-2xl font-semibold tracking-tight">
            No articles found
          </h2>
          <p className="mt-3 text-ink-muted">
            Try a shorter search or browse all articles.
          </p>
        </div>
      )}

      <BlogPagination
        category={category}
        currentPage={result.pagination.page}
        query={query}
        totalPages={result.pagination.totalPages}
      />
    </>
  );
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const view = getBlogViewState(await searchParams);
  const results = await BlogResults({ view });

  return (
    <main id="main-content">
      <section className={`${styles.hero} border-b border-ink/10`}>
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)] lg:items-end lg:gap-16 lg:py-14">
          <div>
            <p className="text-sm font-bold tracking-[0.16em] text-signal-strong uppercase">
              Blog
            </p>
            <h1 className="mt-5 text-balance font-display text-[clamp(3rem,5.3vw,5rem)] leading-[0.95] tracking-[-0.04em]">
              Website optimization for AI agents
            </h1>
          </div>

          <div>
            <p className="max-w-xl text-lg leading-8 text-ink-muted">
              Make websites easier for AI agents to discover, understand, and
              use through content, technical SEO, structured data,
              accessibility, and analytics.
            </p>
            <form
              action="/blog"
              className="relative mt-6 w-full sm:max-w-72"
              role="search"
            >
              {view.category !== "all" ? (
                <input name="category" type="hidden" value={view.category} />
              ) : null}
              <label className="sr-only" htmlFor="blog-search">
                Search articles
              </label>
              <SearchIcon
                className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-faint"
                aria-hidden="true"
              />
              <input
                className={styles.searchInput}
                defaultValue={view.query}
                id="blog-search"
                name="query"
                placeholder="Search articles"
                type="search"
              />
              <button className="sr-only" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-14 lg:py-16">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">{results}</div>
      </section>
    </main>
  );
}
