import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { KEYWORDS_JSON_PATH, loadKeywords } from "../launch-keywords";

describe("launch keyword map loader", () => {
  let cwd: string;

  beforeEach(async () => {
    cwd = await mkdtemp(path.join(os.tmpdir(), "launch-keywords-"));
  });

  afterEach(async () => {
    await rm(cwd, { recursive: true, force: true });
  });

  async function writeKeywordsFile(contents: string) {
    const filePath = path.join(cwd, KEYWORDS_JSON_PATH);
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, contents, "utf8");
  }

  it("returns null when the keyword map file is absent", async () => {
    await expect(loadKeywords(cwd)).resolves.toBeNull();
  });

  it("parses valid keyword entries", async () => {
    await writeKeywordsFile(
      JSON.stringify({
        keywords: [
          { keyword: "invoice software", route: "/uses/invoicing" },
          { keyword: "time tracking", route: "/uses/time-tracking" },
        ],
      }),
    );

    await expect(loadKeywords(cwd)).resolves.toEqual([
      { keyword: "invoice software", route: "/uses/invoicing" },
      { keyword: "time tracking", route: "/uses/time-tracking" },
    ]);
  });

  it("throws an error naming keywords.json when the JSON is invalid", async () => {
    await writeKeywordsFile("{ not json");

    await expect(loadKeywords(cwd)).rejects.toThrow(/keywords\.json/);
  });

  it("throws an error naming the index and field when route is missing", async () => {
    await writeKeywordsFile(
      JSON.stringify({
        keywords: [
          { keyword: "invoice software", route: "/uses/invoicing" },
          { keyword: "time tracking" },
        ],
      }),
    );

    await expect(loadKeywords(cwd)).rejects.toThrow(
      "docs/launch/keywords.json: keywords[1].route must be a non-empty string",
    );
  });
});
