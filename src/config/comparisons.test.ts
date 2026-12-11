import { existsSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { comparisons } from "./comparisons";

describe("comparisons", () => {
  it("lists only comparison pages that exist as explicit routes", () => {
    for (const comparison of comparisons) {
      const page = path.join(
        process.cwd(),
        "src/app",
        comparison.href,
        "page.tsx",
      );
      expect(existsSync(page), `${comparison.href} has no page.tsx`).toBe(true);
    }
  });

  it("gives every comparison a unique, well-formed route", () => {
    const hrefs = comparisons.map((comparison) => comparison.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);

    for (const comparison of comparisons) {
      expect(comparison.href).toMatch(/^\/compare\/[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });
});
