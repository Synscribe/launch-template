import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

import { VISUAL_IDS, type VisualId } from "./visuals";

/**
 * Use-case pages: one JSON file per page in src/content/use-cases.
 *
 * Each file holds generated page content under `data`, following the schema in
 * raw/schema.md, plus the target keyword and page metadata at the top level.
 * Features select a visual by feature ID; the ID list lives in src/lib/visuals.ts.
 */

type TextItem = { title: string; description: string };

export type UseCaseFeature = {
  id: VisualId;
  eyebrow: string;
  title: string;
  description: string;
  highlights: [string, string, string];
};

export type UseCaseFaq = { question: string; answer: string };

export type UseCaseContent = {
  slug: string;
  keyword: string;
  /** Short page name for links and breadcrumbs. */
  anchor: string;
  metaTitle: string;
  metaDescription: string;
  updatedAt: string;
  hero: {
    title: string;
    description: string;
    media?: { type: "image" | "video"; url: string };
  };
  problems: { title: string; description: string; items: TextItem[] };
  solution: { title: string; description: string };
  features: { title: string; description: string; items: UseCaseFeature[] };
  faq: UseCaseFaq[];
  cta: { title: string; description: string; buttonText: string };
};

const contentDirectory = path.join(process.cwd(), "src/content/use-cases");
const brandSuffix = /\s*\|\s*RemoteOperative\s*$/i;

function fail(fileName: string, field: string, expectation: string): never {
  throw new Error(`${fileName}: ${field} must be ${expectation}`);
}

function record(
  value: unknown,
  fileName: string,
  field: string,
): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    fail(fileName, field, "an object");
  }
  return value as Record<string, unknown>;
}

function text(value: unknown, fileName: string, field: string): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    fail(fileName, field, "a non-empty string");
  }
  return value.trim();
}

function list(
  value: unknown,
  fileName: string,
  field: string,
  min: number,
  max: number,
): unknown[] {
  if (!Array.isArray(value) || value.length < min || value.length > max) {
    fail(
      fileName,
      field,
      min === max ? `a list of ${min}` : `a list of ${min} to ${max}`,
    );
  }
  return value;
}

function textItem(value: unknown, fileName: string, field: string): TextItem {
  const item = record(value, fileName, field);
  return {
    title: text(item.title, fileName, `${field}.title`),
    description: text(item.description, fileName, `${field}.description`),
  };
}

function feature(
  value: unknown,
  fileName: string,
  field: string,
): UseCaseFeature {
  const item = record(value, fileName, field);
  const id = text(item.id, fileName, `${field}.id`);
  if (!(VISUAL_IDS as readonly string[]).includes(id)) {
    fail(fileName, `${field}.id`, `one of ${VISUAL_IDS.join(", ")}`);
  }
  const highlights = list(
    item.highlights,
    fileName,
    `${field}.highlights`,
    3,
    3,
  ).map((entry, index) =>
    text(entry, fileName, `${field}.highlights[${index}]`),
  );
  return {
    id: id as VisualId,
    eyebrow: text(item.eyebrow, fileName, `${field}.eyebrow`),
    title: text(item.title, fileName, `${field}.title`),
    description: text(item.description, fileName, `${field}.description`),
    highlights: highlights as [string, string, string],
  };
}

function media(value: unknown, fileName: string) {
  if (value === undefined || value === null) return undefined;
  const item = record(value, fileName, "data.hero.media");
  const type = text(item.type, fileName, "data.hero.media.type");
  if (type !== "image" && type !== "video") {
    fail(fileName, "data.hero.media.type", '"image" or "video"');
  }
  return { type, url: text(item.url, fileName, "data.hero.media.url") } as {
    type: "image" | "video";
    url: string;
  };
}

export function parseUseCase(value: unknown, fileName: string): UseCaseContent {
  const file = record(value, fileName, "file");
  const data = record(file.data, fileName, "data");
  const slug = text(file.slug, fileName, "slug");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    fail(fileName, "slug", "a lowercase, hyphenated identifier");
  }
  if (`${slug}.json` !== fileName) {
    fail(fileName, "slug", `the file name without .json (${fileName})`);
  }

  const hero = record(data.hero, fileName, "data.hero");
  const problems = record(data.problems, fileName, "data.problems");
  const solution = record(data.solution, fileName, "data.solution");
  const features = record(data.features, fileName, "data.features");
  const cta = record(data.cta, fileName, "data.cta");

  const featureItems = list(
    features.items,
    fileName,
    "data.features.items",
    5,
    5,
  ).map((item, index) =>
    feature(item, fileName, `data.features.items[${index}]`),
  );
  const ids = featureItems.map((item) => item.id);
  if (new Set(ids).size !== ids.length) {
    fail(fileName, "data.features.items", "five different feature IDs");
  }

  return {
    slug,
    keyword: text(file.keyword, fileName, "keyword"),
    anchor: text(file.anchor, fileName, "anchor"),
    metaTitle: text(data.metaTitle ?? file.title, fileName, "data.metaTitle")
      .replace(brandSuffix, "")
      .trim(),
    metaDescription: text(
      data.metaDescription ?? file.description,
      fileName,
      "data.metaDescription",
    ),
    updatedAt: text(file.updatedAt, fileName, "updatedAt"),
    hero: {
      title: text(hero.title, fileName, "data.hero.title"),
      description: text(hero.description, fileName, "data.hero.description"),
      media: media(hero.media, fileName),
    },
    problems: {
      title: text(problems.title, fileName, "data.problems.title"),
      description: text(
        problems.description,
        fileName,
        "data.problems.description",
      ),
      items: list(problems.items, fileName, "data.problems.items", 3, 3).map(
        (item, index) =>
          textItem(item, fileName, `data.problems.items[${index}]`),
      ),
    },
    solution: {
      title: text(solution.title, fileName, "data.solution.title"),
      description: text(
        solution.description,
        fileName,
        "data.solution.description",
      ),
    },
    features: {
      title: text(features.title, fileName, "data.features.title"),
      description: text(
        features.description,
        fileName,
        "data.features.description",
      ),
      items: featureItems,
    },
    faq: list(data.faq, fileName, "data.faq", 5, 6).map((item, index) => {
      const entry = record(item, fileName, `data.faq[${index}]`);
      return {
        question: text(entry.question, fileName, `data.faq[${index}].question`),
        answer: text(entry.answer, fileName, `data.faq[${index}].answer`),
      };
    }),
    cta: {
      title: text(cta.title, fileName, "data.cta.title"),
      description: text(cta.description, fileName, "data.cta.description"),
      buttonText: text(cta.buttonText, fileName, "data.cta.buttonText"),
    },
  };
}

async function readUseCase(fileName: string): Promise<UseCaseContent> {
  const raw = await readFile(path.join(contentDirectory, fileName), "utf8");
  return parseUseCase(JSON.parse(raw) as unknown, fileName);
}

/** Every use-case page, sorted by name. */
export async function getAllUseCases(): Promise<UseCaseContent[]> {
  const entries = await readdir(contentDirectory, { withFileTypes: true });
  const useCases = await Promise.all(
    entries
      .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
      .map((entry) => readUseCase(entry.name)),
  );
  return useCases.sort((a, b) => a.anchor.localeCompare(b.anchor));
}

export async function getUseCaseBySlug(
  slug: string,
): Promise<UseCaseContent | undefined> {
  const useCases = await getAllUseCases();
  return useCases.find((useCase) => useCase.slug === slug);
}
