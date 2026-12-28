import { readdir } from "node:fs/promises";
import path from "node:path";

import { describe, expect, it } from "vitest";

import {
  getAllUseCases,
  getGroupedUseCases,
  getUseCaseBySlug,
  getUseCaseGroups,
} from "./use-cases";

// These follow the JSON files instead of naming them, so a site can replace the
// demo pages without editing this test.
describe("use-case content", () => {
  it("loads every drop-in JSON file as validated content", async () => {
    const files = await readdir(
      path.join(process.cwd(), "src/content/use-cases"),
    );
    const slugs = files
      .filter((name) => name.endsWith(".json") && name !== "groups.json")
      .map((name) => name.replace(/\.json$/, ""));
    const useCases = await getAllUseCases();

    expect(slugs.length).toBeGreaterThan(0);
    expect(useCases.map((useCase) => useCase.metadata.slug).sort()).toEqual(
      slugs.sort(),
    );

    for (const useCase of useCases) {
      expect(useCase.hero.visualId).toBeTruthy();
      expect(useCase.solution.items.length).toBeGreaterThan(0);
      expect(useCase.faq.items.length).toBeGreaterThan(0);
      expect(await getUseCaseBySlug(useCase.metadata.slug)).toEqual(useCase);
    }
  });

  it("uses the group manifest order and places every page in its group", async () => {
    const groups = await getUseCaseGroups();
    const groupedUseCases = await getGroupedUseCases();
    const useCases = await getAllUseCases();
    const usedGroups = new Set(
      useCases.map((useCase) => useCase.metadata.group),
    );

    expect(groupedUseCases.map((group) => group.slug)).toEqual(
      groups.map((group) => group.slug).filter((slug) => usedGroups.has(slug)),
    );
    for (const group of groupedUseCases) {
      expect(group.useCases).toEqual(
        useCases.filter((useCase) => useCase.metadata.group === group.slug),
      );
    }
  });

  it("returns undefined for a slug that has no JSON document", async () => {
    await expect(getUseCaseBySlug("missing-use-case")).resolves.toBeUndefined();
  });
});
