import { readFile } from "node:fs/promises";
import path from "node:path";

import { loadKeywords } from "../launch-keywords";
import type { ChecklistItem } from "../launch-checklist";
import {
  USE_CASES_DIRECTORY,
  missingKeywordMapFinding,
  missingPageFinding,
  slugFromRoute,
} from "./landing-page-routes";
import type { AutomatedCheckFinding } from "./types";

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

// "migration" must match a page that says "migrations" (and the reverse), so both
// sides are compared through their simple singular/plural spellings.
function tokenVariants(token: string): string[] {
  const variants = [token];
  if (token.endsWith("ies") && token.length > 3) {
    variants.push(`${token.slice(0, -3)}y`);
  }
  if (token.endsWith("es") && token.length > 2) {
    variants.push(token.slice(0, -2));
  }
  if (token.endsWith("s") && !token.endsWith("ss") && token.length > 1) {
    variants.push(token.slice(0, -1));
  }
  return variants;
}

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

// A malformed page returns a finding instead of throwing so one bad file cannot stop the whole run.
type PageText = { text: string } | { finding: AutomatedCheckFinding } | null;

async function readPageText(cwd: string, slug: string): Promise<PageText> {
  const subject = `${USE_CASES_DIRECTORY}/${slug}.json`;
  let raw: string;
  try {
    raw = await readFile(path.join(cwd, subject), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }

  let page: {
    metadata?: Record<string, unknown>;
    hero?: Record<string, unknown>;
  };
  try {
    page = JSON.parse(raw);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    return {
      finding: {
        subject,
        message:
          "This page is not valid JSON, so its words cannot be compared with its keyword. Fix the file.",
      },
    };
  }
  return {
    text: [
      text(page?.metadata?.slug) || slug,
      text(page?.metadata?.title),
      text(page?.metadata?.description),
      text(page?.hero?.title),
    ].join(" "),
  };
}

export async function checkSlugKeywordAlignment(
  _item: ChecklistItem,
  cwd: string,
): Promise<AutomatedCheckFinding[]> {
  const keywords = await loadKeywords(cwd);
  if (!keywords) {
    return [missingKeywordMapFinding()];
  }

  const findings: AutomatedCheckFinding[] = [];

  for (const entry of keywords) {
    const slug = slugFromRoute(entry.route);
    const page = slug ? await readPageText(cwd, slug) : null;
    if (slug === null || page === null) {
      findings.push(missingPageFinding(entry));
      continue;
    }
    if ("finding" in page) {
      findings.push(page.finding);
      continue;
    }

    const present = new Set(
      normalizeTokens(page.text).flatMap((token) => tokenVariants(token)),
    );
    const missing = [
      ...new Set(
        normalizeTokens(entry.keyword).filter(
          (token) =>
            !tokenVariants(token).some((variant) => present.has(variant)),
        ),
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
