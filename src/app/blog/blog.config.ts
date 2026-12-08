export type BlogFilter = {
  label: string;
  value: string;
  tag: string;
};

// Optional filters map a stable URL value to a real Wisp tag. Remove an entry
// when the publication does not use it; "All" is added by the page itself.
export const BLOG_FILTERS: readonly BlogFilter[] = [];

// The `featured` tag is a placement control, not a reader-facing category.
// The first post returned by Wisp becomes the lead feature; the next three
// become supporting cards.
export const BLOG_FEATURED = {
  tag: "featured",
  limit: 4,
} satisfies {
  tag: string;
  limit: number;
};

export function splitFeaturedPosts<T>(posts: readonly T[]): {
  hero: T | null;
  supporting: T[];
} {
  const pinned = posts.slice(0, BLOG_FEATURED.limit);

  return {
    hero: pinned[0] ?? null,
    supporting: pinned.slice(1),
  };
}

export function getBlogFilter(value: string): BlogFilter | undefined {
  return BLOG_FILTERS.find((filter) => filter.value === value);
}

export function labelForBlogTags(
  tags: ReadonlyArray<{ name: string }>,
): string | null {
  const tag = tags.find(({ name }) => name !== BLOG_FEATURED.tag)?.name;
  if (!tag) return null;

  return (
    BLOG_FILTERS.find((filter) => filter.tag === tag)?.label ??
    tag
      .split("-")
      .filter(Boolean)
      .map((word) => `${word[0]?.toUpperCase() ?? ""}${word.slice(1)}`)
      .join(" ")
  );
}
