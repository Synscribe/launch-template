import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

import { VISUAL_IDS } from "../../src/lib/visuals";
import type { ChecklistItem } from "../launch-checklist";
import { USE_CASES_DIRECTORY } from "./landing-page-routes";
import type { AutomatedCheckFinding } from "./types";

const KNOWN_IDS: ReadonlySet<string> = new Set(VISUAL_IDS);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Whether two pictures look alike is a human call (VIS-02); this only checks ids.
export async function checkUniqueFeatureVisuals(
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
  const firstUser = new Map<string, { title: string; file: string }>();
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
          "This page is not valid JSON, so its feature visuals cannot be checked.",
      });
      continue;
    }

    const solution = isRecord(page) ? page.solution : undefined;
    const features =
      isRecord(solution) && Array.isArray(solution.items) ? solution.items : [];

    for (const feature of features) {
      if (!isRecord(feature)) continue;
      const title =
        typeof feature.title === "string" && feature.title.trim() !== ""
          ? feature.title
          : "(untitled feature)";
      const id =
        typeof feature.visualId === "string" ? feature.visualId.trim() : "";

      if (id === "") {
        findings.push({
          subject,
          message: `The feature "${title}" has no visual. Give it its own visualId.`,
        });
        continue;
      }
      if (!KNOWN_IDS.has(id)) {
        findings.push({
          subject,
          message: `The feature "${title}" uses the visual "${id}", which does not exist. Pick an id from the visuals gallery (/dev/visuals).`,
        });
        continue;
      }
      const earlier = firstUser.get(id);
      if (!earlier) {
        firstUser.set(id, { title, file: name });
      } else if (earlier.title !== title) {
        findings.push({
          subject,
          message: `The features "${title}" and "${earlier.title}" (${earlier.file}) share the visual "${id}". Give each feature its own visual.`,
        });
      }
    }
  }
  return findings;
}
