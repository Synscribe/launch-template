import { readFile, readdir } from "node:fs/promises";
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
const SITE_CONFIG_PATH = "src/config/site.ts";

// Scans the file text rather than importing it: the config reads the environment on load.
// Every /uses/<slug> href in the file sits in the header or footer menus.
async function navigationSlugs(cwd: string): Promise<Set<string> | null> {
  let source: string;
  try {
    source = await readFile(path.join(cwd, SITE_CONFIG_PATH), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
  const linked = new Set<string>();
  for (const match of source.matchAll(
    /href:\s*["']\/uses\/([^"'/#?]+)\/?["']/g,
  )) {
    linked.add(match[1]);
  }
  return linked;
}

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

  const navLinked = await navigationSlugs(cwd);
  if (navLinked === null) {
    findings.push({
      subject: SITE_CONFIG_PATH,
      message:
        "The site config file is missing, so the header and footer links cannot be checked.",
    });
  } else {
    for (const slug of slugs) {
      if (!navLinked.has(slug)) {
        findings.push({
          subject: `${USE_CASES_DIRECTORY}/${slug}.json`,
          message: `This page isn't linked from the header nav or the footer, so visitors and search engines can't find it. Add a link to /uses/${slug} in ${SITE_CONFIG_PATH}.`,
        });
      }
    }
  }

  return findings;
}
