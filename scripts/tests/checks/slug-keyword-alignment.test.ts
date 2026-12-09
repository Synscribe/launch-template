import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { AUTOMATED_CHECKS } from "../../checks";
import {
  checkSlugKeywordAlignment,
  normalizeTokens,
} from "../../checks/slug-keyword-alignment";
import type { ChecklistItem } from "../../launch-checklist";

const temporaryDirectories: string[] = [];

const item: ChecklistItem = {
  id: "LP-02",
  title: "Each page slug and copy match its keyword",
  priority: "P0",
  group: "every site",
  status: "auto",
  check: "slug-keyword-alignment",
  details: [],
};

type Page = {
  slug: string;
  title?: string;
  description?: string;
  heroTitle?: string;
};

async function fixture(options: {
  pages: Page[];
  keywords: { keyword: string; route: string }[] | null;
}): Promise<string> {
  const cwd = await mkdtemp(path.join(tmpdir(), "launch-slug-"));
  temporaryDirectories.push(cwd);
  const useCases = path.join(cwd, "src/content/use-cases");
  await mkdir(useCases, { recursive: true });
  await writeFile(path.join(useCases, "groups.json"), "[]");
  for (const page of options.pages) {
    await writeFile(
      path.join(useCases, `${page.slug}.json`),
      JSON.stringify({
        metadata: {
          slug: page.slug,
          title: page.title ?? "",
          description: page.description ?? "",
        },
        hero: { title: page.heroTitle ?? "" },
      }),
    );
  }
  if (options.keywords) {
    await mkdir(path.join(cwd, "docs/launch"), { recursive: true });
    await writeFile(
      path.join(cwd, "docs/launch/keywords.json"),
      JSON.stringify({ keywords: options.keywords }),
    );
  }
  return cwd;
}

describe("normalizeTokens", () => {
  it("lowercases, strips punctuation, splits hyphens and drops stopwords", () => {
    expect(
      normalizeTokens("The AI-powered Video Editor, for your Team!"),
    ).toEqual(["ai", "powered", "video", "editor", "team"]);
  });
});

describe("slug-keyword-alignment check", () => {
  afterEach(async () => {
    await Promise.all(
      temporaryDirectories
        .splice(0)
        .map((directory) => rm(directory, { recursive: true, force: true })),
    );
  });

  it("is registered", () => {
    expect(AUTOMATED_CHECKS["slug-keyword-alignment"]).toBe(
      checkSlugKeywordAlignment,
    );
  });

  it("passes when every keyword token is on the page", async () => {
    const cwd = await fixture({
      pages: [{ slug: "video-editor", title: "A video editor" }],
      keywords: [{ keyword: "video editor", route: "/uses/video-editor" }],
    });
    expect(await checkSlugKeywordAlignment(item, cwd)).toEqual([]);
  });

  it("normalizes hyphens and stopwords across slug, title, description and hero", async () => {
    const cwd = await fixture({
      pages: [
        {
          slug: "ai-video-editor-for-creators",
          title: "AI-powered editing for creators",
        },
      ],
      keywords: [
        {
          keyword: "AI-powered video editor",
          route: "/uses/ai-video-editor-for-creators/",
        },
      ],
    });
    expect(await checkSlugKeywordAlignment(item, cwd)).toEqual([]);
  });

  it("counts description and hero title toward the match", async () => {
    const cwd = await fixture({
      pages: [
        {
          slug: "editor",
          description: "Fast video tools",
          heroTitle: "Subtitles",
        },
      ],
      keywords: [{ keyword: "video editor subtitles", route: "/uses/editor" }],
    });
    expect(await checkSlugKeywordAlignment(item, cwd)).toEqual([]);
  });

  it("reports the missing words, the keyword and the file", async () => {
    const cwd = await fixture({
      pages: [{ slug: "video-editor", title: "Video editor" }],
      keywords: [
        { keyword: "cheap video editor pricing", route: "/uses/video-editor" },
      ],
    });
    const findings = await checkSlugKeywordAlignment(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0].subject).toBe("src/content/use-cases/video-editor.json");
    expect(findings[0].message).toContain('"cheap video editor pricing"');
    expect(findings[0].message).toContain("never use: cheap, pricing.");
  });

  it("reports a route with no page file, naming the route", async () => {
    const cwd = await fixture({
      pages: [],
      keywords: [{ keyword: "video editor", route: "/uses/ghost" }],
    });
    const findings = await checkSlugKeywordAlignment(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0].subject).toBe("/uses/ghost");
    expect(findings[0].message).toContain('"video editor"');
  });

  it("reports a missing keyword map and stops", async () => {
    const cwd = await fixture({ pages: [], keywords: null });
    const findings = await checkSlugKeywordAlignment(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0].subject).toBe("docs/launch/keywords.json");
    expect(findings[0].message).toMatch(/missing/i);
  });

  it("lets a malformed keyword map throw", async () => {
    const cwd = await fixture({ pages: [], keywords: null });
    await mkdir(path.join(cwd, "docs/launch"), { recursive: true });
    await writeFile(path.join(cwd, "docs/launch/keywords.json"), "{nope");
    await expect(checkSlugKeywordAlignment(item, cwd)).rejects.toThrow();
  });

  it("treats singular and plural forms of the same word as a match", async () => {
    const cwd = await fixture({
      pages: [
        {
          slug: "website-migrations",
          title: "Website migrations that protect SEO",
          heroTitle: "Move your site safely",
        },
        {
          slug: "startup-launches",
          title: "Launch pages for new companies",
        },
      ],
      keywords: [
        { keyword: "website migration seo", route: "/uses/website-migrations" },
        {
          keyword: "startup launches company",
          route: "/uses/startup-launches",
        },
      ],
    });
    expect(await checkSlugKeywordAlignment(item, cwd)).toEqual([]);
  });

  it("does not let a short plural strip match an unrelated longer word", async () => {
    const cwd = await fixture({
      pages: [
        {
          slug: "business-sites",
          title: "Sites for small business owners",
        },
      ],
      keywords: [{ keyword: "bus sites", route: "/uses/business-sites" }],
    });
    const findings = await checkSlugKeywordAlignment(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0]?.message).toContain("bus");
  });

  it("reports a malformed page as a finding naming the file", async () => {
    const cwd = await fixture({
      pages: [],
      keywords: [{ keyword: "broken page", route: "/uses/broken" }],
    });
    await writeFile(
      path.join(cwd, "src/content/use-cases/broken.json"),
      "{ not json",
    );
    const findings = await checkSlugKeywordAlignment(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0]?.subject).toBe("src/content/use-cases/broken.json");
    expect(findings[0]?.message).toContain("not valid JSON");
  });
});
