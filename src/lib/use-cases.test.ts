import { describe, expect, it } from "vitest";

import { getAllUseCases, parseUseCase } from "./use-cases";

function validFile() {
  const feature = (id: string) => ({
    id,
    eyebrow: "Core technology",
    title: "A feature title",
    description: "What the feature does for this page.",
    highlights: ["One", "Two", "Three"],
  });
  return {
    slug: "example-page",
    keyword: "example keyword",
    anchor: "Example Page",
    title: "Example | RemoteOperative",
    description: "Example description.",
    updatedAt: "2026-12-02T13:44:01.367Z",
    data: {
      metaTitle: "Example Page | Any Make | RemoteOperative",
      metaDescription: "Example meta description.",
      hero: { title: "Example hero", description: "Hero description." },
      problems: {
        title: "Problems",
        description: "Why it hurts.",
        items: [1, 2, 3].map((n) => ({
          title: `Problem ${n}`,
          description: "Detail.",
        })),
      },
      solution: { title: "Solution", description: "How it helps." },
      features: {
        title: "Features",
        description: "Five features.",
        items: [
          feature("mechanical-actuation"),
          feature("machine-agnostic-fitment"),
          feature("two-hour-install"),
          feature("manual-operation-preserved"),
          feature("engine-audio"),
        ],
      },
      faq: [1, 2, 3, 4, 5].map((n) => ({
        question: `Question ${n}?`,
        answer: "Answer.",
      })),
      cta: { title: "CTA", description: "Next step.", buttonText: "Book" },
    },
  };
}

describe("use-case content", () => {
  it("parses a valid page and strips the brand from the meta title", () => {
    const page = parseUseCase(validFile(), "example-page.json");
    expect(page.metaTitle).toBe("Example Page | Any Make");
    expect(page.features.items).toHaveLength(5);
  });

  it("rejects an unknown feature ID", () => {
    const file = validFile();
    file.data.features.items[0].id = "workflow-autonomy";
    expect(() => parseUseCase(file, "example-page.json")).toThrow(
      /features\.items\[0\]\.id/,
    );
  });

  it("rejects a repeated feature ID", () => {
    const file = validFile();
    file.data.features.items[1].id = "mechanical-actuation";
    expect(() => parseUseCase(file, "example-page.json")).toThrow(
      /five different feature IDs/,
    );
  });

  it("requires the slug to match the file name", () => {
    expect(() => parseUseCase(validFile(), "other.json")).toThrow(/slug/);
  });

  it("loads every page in the content folder", async () => {
    const pages = await getAllUseCases();
    expect(pages.length).toBeGreaterThan(0);
    expect(new Set(pages.map((page) => page.slug)).size).toBe(pages.length);
  });
});
