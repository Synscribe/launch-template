import { readFile } from "node:fs/promises";
import path from "node:path";

import { KEYWORDS_JSON_PATH, loadKeywords } from "../launch-keywords";
import type { ChecklistItem } from "../launch-checklist";
import type { AutomatedCheckFinding } from "./types";

const USE_CASES_DIRECTORY = "src/content/use-cases";
const ROUTE_PREFIX = "/uses/";

// Words a searcher's keyword can carry that a page slug or headline rightly drops.
const STOPWORDS = new Set([
  "a",
  "an",
  "the",
  "for",
  "of",
  "to",
  "and",
  "in",
  "on",
  "with",
  "your",
]);

export function normalizeTokens(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((token) => token && !STOPWORDS.has(token));
}

function slugFromRoute(route: string): string | null {
  const trimmed = route.replace(/\/+$/, "");
  if (!trimmed.startsWith(ROUTE_PREFIX)) return null;
  const slug = trimmed.slice(ROUTE_PREFIX.length);
  // A slug is one path segment; anything else cannot name a page file.
  return slug && !slug.includes("/") && slug !== "groups" ? slug : null;
}

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

async function readPageText(cwd: string, slug: string): Promise<string | null> {
  let raw: string;
  try {
    raw = await readFile(
      path.join(cwd, USE_CASES_DIRECTORY, `${slug}.json`),
      "utf8",
    );
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }

  const page = JSON.parse(raw) as {
    metadata?: Record<string, unknown>;
    hero?: Record<string, unknown>;
  };
  return [
    text(page.metadata?.slug) || slug,
    text(page.metadata?.title),
    text(page.metadata?.description),
    text(page.hero?.title),
  ].join(" ");
}

export async function checkSlugKeywordAlignment(
  _item: ChecklistItem,
  cwd: string,
): Promise<AutomatedCheckFinding[]> {
  const keywords = await loadKeywords(cwd);
  if (!keywords) {
    return [
      {
        subject: KEYWORDS_JSON_PATH,
        message:
          "The keyword-to-page map is missing. The launch skill drafts it for you to confirm.",
      },
    ];
  }

  const findings: AutomatedCheckFinding[] = [];

  for (const entry of keywords) {
    const slug = slugFromRoute(entry.route);
    const pageText = slug ? await readPageText(cwd, slug) : null;
    if (slug === null || pageText === null) {
      findings.push({
        subject: entry.route,
        message: `The keyword "${entry.keyword}" points at a page that does not exist. Create the page or fix the route.`,
      });
      continue;
    }

    const present = new Set(normalizeTokens(pageText));
    const missing = [
      ...new Set(
        normalizeTokens(entry.keyword).filter((token) => !present.has(token)),
      ),
    ];
    if (missing.length > 0) {
      findings.push({
        subject: `${USE_CASES_DIRECTORY}/${slug}.json`,
        message: `The keyword "${entry.keyword}" is not fully on this page. The slug, title, description and hero title never use: ${missing.join(", ")}. Add the missing words to the page.`,
      });
    }
  }

  return findings;
}
