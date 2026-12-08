import { readFile } from "node:fs/promises";
import path from "node:path";

export const KEYWORDS_JSON_PATH = "docs/launch/keywords.json";

export type KeywordEntry = {
  keyword: string;
  route: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseEntry(raw: unknown, index: number): KeywordEntry {
  const field = `${KEYWORDS_JSON_PATH}: keywords[${index}]`;
  if (!isRecord(raw)) throw new Error(`${field} must be an object`);

  if (typeof raw.keyword !== "string" || !raw.keyword.trim()) {
    throw new Error(`${field}.keyword must be a non-empty string`);
  }
  if (typeof raw.route !== "string" || !raw.route.trim()) {
    throw new Error(`${field}.route must be a non-empty string`);
  }

  return { keyword: raw.keyword.trim(), route: raw.route.trim() };
}

export async function loadKeywords(
  cwd: string,
): Promise<KeywordEntry[] | null> {
  let text: string;
  try {
    text = await readFile(path.join(cwd, KEYWORDS_JSON_PATH), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    throw new Error(
      `${KEYWORDS_JSON_PATH} is not valid JSON: ${(error as Error).message}`,
    );
  }

  if (!isRecord(parsed) || !Array.isArray(parsed.keywords)) {
    throw new Error(`${KEYWORDS_JSON_PATH} must have a keywords array`);
  }

  return parsed.keywords.map((raw, index) => parseEntry(raw, index));
}
