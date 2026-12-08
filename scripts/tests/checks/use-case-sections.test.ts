import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { AUTOMATED_CHECKS } from "../../checks";
import { checkUseCaseSections } from "../../checks/use-case-sections";
import type { ChecklistItem } from "../../launch-checklist";

const temporaryDirectories: string[] = [];

const item: ChecklistItem = {
  id: "LP-03",
  title: "landing pages have the must-have sections",
  priority: "P0",
  group: "every site",
  status: "auto",
  check: "use-case-sections",
  details: [],
};

function completePage(): Record<string, unknown> {
  return {
    hero: { title: "Hero" },
    problem: { title: "Problem" },
    solution: { items: [{ visualId: "one" }, { title: "no visual" }] },
    faq: { items: [{ question: "Q", answer: "A" }] },
    cta: { title: "Start" },
  };
}

async function fixture(pages: Record<string, unknown>): Promise<string> {
  const cwd = await mkdtemp(path.join(tmpdir(), "launch-sections-"));
  temporaryDirectories.push(cwd);
  const useCases = path.join(cwd, "src/content/use-cases");
  await mkdir(useCases, { recursive: true });
  await writeFile(path.join(useCases, "groups.json"), "[]");
  for (const [slug, page] of Object.entries(pages)) {
    await writeFile(path.join(useCases, `${slug}.json`), JSON.stringify(page));
  }
  return cwd;
}

afterEach(async () => {
  await Promise.all(
    temporaryDirectories
      .splice(0)
      .map((dir) => rm(dir, { recursive: true, force: true })),
  );
});

describe("use-case-sections check", () => {
  it("is registered under its checklist name", () => {
    expect(AUTOMATED_CHECKS["use-case-sections"]).toBe(checkUseCaseSections);
  });

  it("passes on the template's own example pages", async () => {
    expect(await checkUseCaseSections(item, process.cwd())).toEqual([]);
  });

  it("passes a complete page", async () => {
    const cwd = await fixture({ good: completePage() });
    expect(await checkUseCaseSections(item, cwd)).toEqual([]);
  });

  it("flags a page with no FAQ", async () => {
    const page: Record<string, unknown> = completePage();
    delete page.faq;
    const cwd = await fixture({ nofaq: page });
    const findings = await checkUseCaseSections(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0]?.subject).toBe("src/content/use-cases/nofaq.json");
    expect(findings[0]?.message).toContain("FAQ section is missing");
  });

  it("flags an FAQ with no questions", async () => {
    const cwd = await fixture({
      empty: { ...completePage(), faq: { items: [] } },
    });
    expect(await checkUseCaseSections(item, cwd)).toHaveLength(1);
  });

  it("flags a page where no feature carries a visual", async () => {
    const cwd = await fixture({
      novisual: { ...completePage(), solution: { items: [{ title: "a" }] } },
    });
    const findings = await checkUseCaseSections(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0]?.message).toContain("visualId");
  });

  it("gives one finding per missing section per file", async () => {
    const cwd = await fixture({ bare: {}, ok: completePage() });
    const findings = await checkUseCaseSections(item, cwd);
    expect(findings).toHaveLength(5);
    expect(
      findings.every((f) => f.subject === "src/content/use-cases/bare.json"),
    ).toBe(true);
  });

  it("reports malformed JSON as a finding", async () => {
    const cwd = await fixture({});
    await writeFile(
      path.join(cwd, "src/content/use-cases/broken.json"),
      "{ not json",
    );
    const findings = await checkUseCaseSections(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0]?.message).toContain("not valid JSON");
  });

  it("treats a non-object page as missing every section", async () => {
    const cwd = await fixture({ list: [] });
    expect(await checkUseCaseSections(item, cwd)).toHaveLength(5);
  });

  it("lets non-parse read errors propagate", async () => {
    const cwd = await fixture({});
    await mkdir(path.join(cwd, "src/content/use-cases/dir.json"));
    await expect(checkUseCaseSections(item, cwd)).rejects.toThrow();
  });
});
