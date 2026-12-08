import { readdir } from "node:fs/promises";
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

const MIN_PAGES = 10;
const MAX_PAGES = 15;

async function landingPageSlugs(cwd: string): Promise<string[]> {
  let entries: string[];
  try {
    entries = await readdir(path.join(cwd, USE_CASES_DIRECTORY));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }

  return entries
    .filter((name) => name.endsWith(".json") && name !== "groups.json")
    .map((name) => name.slice(0, -".json".length))
    .sort();
}

export async function checkLandingPageCount(
  _item: ChecklistItem,
  cwd: string,
): Promise<AutomatedCheckFinding[]> {
  const findings: AutomatedCheckFinding[] = [];
  const slugs = await landingPageSlugs(cwd);

  if (slugs.length < MIN_PAGES || slugs.length > MAX_PAGES) {
    findings.push({
      subject: USE_CASES_DIRECTORY,
      message: `There are ${slugs.length} landing pages. A launch needs ${MIN_PAGES} to ${MAX_PAGES}, one for each search keyword.`,
    });
  }

  const keywords = await loadKeywords(cwd);
  if (!keywords) {
    findings.push(missingKeywordMapFinding());
    return findings;
  }

  const pageSlugs = new Set(slugs);
  const linkedSlugs = new Set<string>();

  for (const entry of keywords) {
    const slug = slugFromRoute(entry.route);
    if (slug && pageSlugs.has(slug)) {
      linkedSlugs.add(slug);
    } else {
      findings.push(missingPageFinding(entry));
    }
  }

  for (const slug of slugs) {
    if (!linkedSlugs.has(slug)) {
      findings.push({
        subject: `${USE_CASES_DIRECTORY}/${slug}.json`,
        message:
          "This landing page has no keyword pointing at it. Add its keyword to the keyword map or remove the page.",
      });
    }
  }

  return findings;
}
