import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { AUTOMATED_CHECKS } from "../../checks";
import { checkUniqueFeatureVisuals } from "../../checks/unique-feature-visuals";
import type { ChecklistItem } from "../../launch-checklist";

const temporaryDirectories: string[] = [];

const item: ChecklistItem = {
  id: "VIS-01",
  title: "every feature has its own unique micro UI",
  priority: "P0",
  group: "every site",
  status: "auto",
  check: "unique-feature-visuals",
  details: [],
};

function page(
  features: Array<{ title: string; visualId?: string }>,
): Record<string, unknown> {
  return { solution: { items: features } };
}

async function fixture(pages: Record<string, string>): Promise<string> {
  const cwd = await mkdtemp(path.join(tmpdir(), "launch-visuals-"));
  temporaryDirectories.push(cwd);
  const useCases = path.join(cwd, "src/content/use-cases");
  await mkdir(useCases, { recursive: true });
  await writeFile(path.join(useCases, "groups.json"), "[]");
  for (const [slug, raw] of Object.entries(pages)) {
    await writeFile(path.join(useCases, `${slug}.json`), raw);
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

describe("checkUniqueFeatureVisuals", () => {
  it("is registered under its checklist name", () => {
    expect(AUTOMATED_CHECKS["unique-feature-visuals"]).toBe(
      checkUniqueFeatureVisuals,
    );
  });

  it("passes when every feature has its own known visual", async () => {
    const cwd = await fixture({
      a: JSON.stringify(
        page([
          { title: "Inventory", visualId: "url-inventory" },
          { title: "Decisions", visualId: "url-decisions" },
        ]),
      ),
      b: JSON.stringify(page([{ title: "Gates", visualId: "release-gates" }])),
    });
    expect(await checkUniqueFeatureVisuals(item, cwd)).toEqual([]);
  });

  it("flags two features that share a visual, naming both", async () => {
    const cwd = await fixture({
      a: JSON.stringify(
        page([{ title: "Inventory", visualId: "url-inventory" }]),
      ),
      b: JSON.stringify(
        page([{ title: "Crawl list", visualId: "url-inventory" }]),
      ),
    });
    const findings = await checkUniqueFeatureVisuals(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0].subject).toBe("src/content/use-cases/b.json");
    expect(findings[0].message).toContain("Crawl list");
    expect(findings[0].message).toContain("Inventory");
    expect(findings[0].message).toContain("url-inventory");
  });

  it("does not flag one feature repeated with the same title", async () => {
    const cwd = await fixture({
      a: JSON.stringify(
        page([{ title: "Inventory", visualId: "url-inventory" }]),
      ),
      b: JSON.stringify(
        page([{ title: "Inventory", visualId: "url-inventory" }]),
      ),
    });
    expect(await checkUniqueFeatureVisuals(item, cwd)).toEqual([]);
  });

  it("flags a feature with no visual", async () => {
    const cwd = await fixture({
      a: JSON.stringify(page([{ title: "Bare feature" }])),
    });
    const findings = await checkUniqueFeatureVisuals(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0].message).toContain("Bare feature");
    expect(findings[0].message).toContain("no visual");
  });

  it("flags a visual id that is not in the registry", async () => {
    const cwd = await fixture({
      a: JSON.stringify(page([{ title: "Odd", visualId: "made-up-id" }])),
    });
    const findings = await checkUniqueFeatureVisuals(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0].message).toContain("Odd");
    expect(findings[0].message).toContain("made-up-id");
  });

  it("reports invalid JSON as a finding", async () => {
    const cwd = await fixture({ a: "{ nope" });
    const findings = await checkUniqueFeatureVisuals(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0].message).toContain("not valid JSON");
  });

  it("passes when there is no use-cases folder", async () => {
    const cwd = await mkdtemp(path.join(tmpdir(), "launch-visuals-"));
    temporaryDirectories.push(cwd);
    expect(await checkUniqueFeatureVisuals(item, cwd)).toEqual([]);
  });
});
