import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

import type { ChecklistItem } from "../launch-checklist";
import { USE_CASES_DIRECTORY } from "./landing-page-routes";
import type { AutomatedCheckFinding } from "./types";

type Section = Record<string, unknown> | undefined;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function items(section: Section): unknown[] {
  return Array.isArray(section?.items) ? section.items : [];
}

// Presence only: layout is deliberately flexible, so order is never checked.
function missingSections(page: Record<string, unknown>): string[] {
  const missing: string[] = [];
  const section = (key: string): Section =>
    isRecord(page[key]) ? page[key] : undefined;

  if (!section("hero")) {
    missing.push(
      "The hero section is missing. Add the top banner with the main headline.",
    );
  }
  if (!section("problem")) {
    missing.push(
      "The problem section is missing. Add the section that spells out the reader's pain.",
    );
  }
  if (!section("solution")) {
    missing.push("The solution section is missing. Add the feature blocks.");
  } else if (
    !items(section("solution")).some(
      (feature) =>
        isRecord(feature) &&
        typeof feature.visualId === "string" &&
        feature.visualId.trim() !== "",
    )
  ) {
    missing.push(
      "No feature in this page carries a visual. Each feature block needs its small illustration (visualId).",
    );
  }
  if (items(section("faq")).length === 0) {
    missing.push("The FAQ section is missing or has no questions.");
  }
  if (!section("cta")) {
    missing.push("The call-to-action section is missing.");
  }
  return missing;
}

export async function checkUseCaseSections(
  _item: ChecklistItem,
  cwd: string,
): Promise<AutomatedCheckFinding[]> {
  let entries: string[];
  try {
    entries = await readdir(path.join(cwd, USE_CASES_DIRECTORY));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }

  const findings: AutomatedCheckFinding[] = [];
  const files = entries
    .filter((name) => name.endsWith(".json") && name !== "groups.json")
    .sort();

  for (const name of files) {
    const subject = `${USE_CASES_DIRECTORY}/${name}`;
    const raw = await readFile(
      path.join(cwd, USE_CASES_DIRECTORY, name),
      "utf8",
    );
    let page: unknown;
    try {
      page = JSON.parse(raw);
    } catch (error) {
      // Malformed JSON is an operator mistake worth a finding; anything else is a real fault.
      if (!(error instanceof SyntaxError)) throw error;
      findings.push({
        subject,
        message:
          "This page is not valid JSON, so its sections cannot be checked.",
      });
      continue;
    }
    for (const message of missingSections(isRecord(page) ? page : {})) {
      findings.push({ subject, message });
    }
  }
  return findings;
}
