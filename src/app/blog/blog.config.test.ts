import { describe, expect, it } from "vitest";

import {
  BLOG_FEATURED,
  BLOG_FILTERS,
  getBlogFilter,
  labelForBlogTags,
  splitFeaturedPosts,
} from "./blog.config";

describe("blog index configuration", () => {
  it("keeps optional filter URL values and tags unique", () => {
    expect(new Set(BLOG_FILTERS.map((filter) => filter.value)).size).toBe(
      BLOG_FILTERS.length,
    );
    expect(new Set(BLOG_FILTERS.map((filter) => filter.tag)).size).toBe(
      BLOG_FILTERS.length,
    );
  });

  it("does not expose an unconfigured demo filter", () => {
    expect(getBlogFilter("tips-and-tricks")).toBeUndefined();
    expect(labelForBlogTags([{ name: "tips-and-tricks" }])).toBe(
      "Tips And Tricks",
    );
  });

  it("uses real category tags and keeps the placement tag hidden", () => {
    expect(
      labelForBlogTags([{ name: "featured" }, { name: "announcements" }]),
    ).toBe("Announcements");
    expect(labelForBlogTags([{ name: "featured" }])).toBeNull();
    expect(labelForBlogTags([])).toBeNull();
  });

  it("uses the featured tag for one lead and up to three supporting posts", () => {
    expect(BLOG_FEATURED).toEqual({ tag: "featured", limit: 4 });

    const posts = ["one", "two", "three", "four", "five"];
    expect(splitFeaturedPosts(posts)).toEqual({
      hero: "one",
      supporting: ["two", "three", "four"],
    });
  });

  it("omits the featured layout when no posts use the tag", () => {
    expect(splitFeaturedPosts([])).toEqual({ hero: null, supporting: [] });
  });
});
