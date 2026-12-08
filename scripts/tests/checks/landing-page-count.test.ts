import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { AUTOMATED_CHECKS } from "../../checks";
import { checkLandingPageCount } from "../../checks/landing-page-count";
import type { ChecklistItem } from "../../launch-checklist";

const temporaryDirectories: string[] = [];

const item: ChecklistItem = {
  id: "LP-01",
  title: "10-15 landing pages exist and are all linked",
  priority: "P0",
  group: "every site",
  status: "auto",
  check: "landing-page-count",
  details: [],
};

async function fixture(options: {
  slugs: string[];
  keywordRoutes?: string[] | null;
  withGroups?: boolean;
  navSlugs?: string[];
}): Promise<string> {
  const cwd = await mkdtemp(path.join(tmpdir(), "launch-lp-"));
  temporaryDirectories.push(cwd);
  const useCases = path.join(cwd, "src/content/use-cases");
  await mkdir(useCases, { recursive: true });
  for (const slug of options.slugs) {
    await writeFile(
      path.join(useCases, `${slug}.json`),
      JSON.stringify({ metadata: { slug } }),
    );
  }
  if (options.withGroups) {
    await writeFile(path.join(useCases, "groups.json"), "[]");
  }
  if (options.keywordRoutes) {
    await mkdir(path.join(cwd, "docs/launch"), { recursive: true });
    await writeFile(
      path.join(cwd, "docs/launch/keywords.json"),
      JSON.stringify({
        keywords: options.keywordRoutes.map((route) => ({
          keyword: `kw ${route}`,
          route,
        })),
      }),
    );
  }
  // Default: every page linked, so tests that are not about links stay focused.
  const navSlugs = options.navSlugs ?? options.slugs;
  await mkdir(path.join(cwd, "src/config"), { recursive: true });
  await writeFile(
    path.join(cwd, "src/config/site.ts"),
    `export const siteConfig = {
  navigation: [{ label: "Use Cases", href: "/uses" }],
  footerNavigation: [
    { id: "u", label: "Use Cases", links: [
${navSlugs.map((slug) => `      { label: "${slug}", href: "/uses/${slug}" },`).join("\n")}
    ] },
  ],
};
`,
  );
  return cwd;
}

const slugs = (count: number) =>
  Array.from({ length: count }, (_, index) => `page-${index + 1}`);
const routes = (list: string[]) => list.map((slug) => `/uses/${slug}`);

describe("landing-page-count check", () => {
  afterEach(async () => {
    await Promise.all(
      temporaryDirectories
        .splice(0)
        .map((directory) => rm(directory, { recursive: true, force: true })),
    );
  });

  it("is registered", () => {
    expect(AUTOMATED_CHECKS["landing-page-count"]).toBe(checkLandingPageCount);
  });

  it("passes when 12 pages match 12 keywords", async () => {
    const list = slugs(12);
    const cwd = await fixture({ slugs: list, keywordRoutes: routes(list) });
    expect(await checkLandingPageCount(item, cwd)).toEqual([]);
  });

  it("does not count groups.json as a page", async () => {
    const list = slugs(10);
    const cwd = await fixture({
      slugs: list,
      keywordRoutes: routes(list),
      withGroups: true,
    });
    expect(await checkLandingPageCount(item, cwd)).toEqual([]);
  });

  it("reports a missing keyword map", async () => {
    const cwd = await fixture({ slugs: slugs(12), keywordRoutes: null });
    const findings = await checkLandingPageCount(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0].subject).toBe("docs/launch/keywords.json");
    expect(findings[0].message).toMatch(/missing/i);
  });

  it("reports too few and too many pages with the actual count", async () => {
    const few = slugs(9);
    const fewCwd = await fixture({ slugs: few, keywordRoutes: routes(few) });
    const fewFindings = await checkLandingPageCount(item, fewCwd);
    expect(fewFindings).toHaveLength(1);
    expect(fewFindings[0].message).toContain("9");

    const many = slugs(16);
    const manyCwd = await fixture({ slugs: many, keywordRoutes: routes(many) });
    const manyFindings = await checkLandingPageCount(item, manyCwd);
    expect(manyFindings).toHaveLength(1);
    expect(manyFindings[0].message).toContain("16");
  });

  it("reports a keyword route with no page and a page with no keyword", async () => {
    const list = slugs(12);
    const keywordRoutes = [...routes(list.slice(1)), "/uses/ghost"];
    const cwd = await fixture({ slugs: list, keywordRoutes });
    const findings = await checkLandingPageCount(item, cwd);
    expect(findings.map((finding) => finding.subject).sort()).toEqual([
      "/uses/ghost",
      "src/content/use-cases/page-1.json",
    ]);
  });

  it("resolves a trailing-slash route the same way as slug-keyword-alignment", async () => {
    const list = slugs(12);
    const cwd = await fixture({
      slugs: list,
      keywordRoutes: list.map((slug) => `/uses/${slug}/`),
    });
    expect(await checkLandingPageCount(item, cwd)).toEqual([]);
  });

  it("flags a page that is not linked from the header nav or footer", async () => {
    const list = slugs(12);
    const cwd = await fixture({
      slugs: list,
      keywordRoutes: routes(list),
      navSlugs: list.slice(1),
    });
    const findings = await checkLandingPageCount(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0].subject).toBe("src/content/use-cases/page-1.json");
    expect(findings[0].message).toContain("isn't linked from the header nav");
  });
});
