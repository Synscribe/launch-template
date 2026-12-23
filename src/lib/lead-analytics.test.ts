import { describe, expect, it, vi } from "vitest";

import { trackContactLead } from "./lead-analytics";

const fields = {
  name: "Ada Lovelace",
  email: "Ada@Example.com",
  company: "",
  website: "",
  message: "Something private",
};

function track(overrides: Partial<typeof fields> = {}) {
  const calls: unknown[][] = [];
  const client = {
    identify: vi.fn((...args: unknown[]) => calls.push(["identify", ...args])),
    capture: vi.fn((...args: unknown[]) => calls.push(["capture", ...args])),
  };
  trackContactLead(client, { ...fields, ...overrides });
  return calls;
}

describe("trackContactLead", () => {
  it("identifies the person before the event, so the event belongs to them", () => {
    expect(track()).toEqual([
      [
        "identify",
        "ada@example.com",
        { email: "ada@example.com", name: "Ada Lovelace" },
      ],
      ["capture", "contact_form_submitted", { source: "contact" }],
    ]);
  });

  it("adds the company and website when they are given", () => {
    expect(
      track({ company: "Analytical", website: "https://example.com/" })[0][2],
    ).toEqual({
      email: "ada@example.com",
      name: "Ada Lovelace",
      company: "Analytical",
      website: "https://example.com/",
    });
  });

  it("never sends the message", () => {
    expect(JSON.stringify(track())).not.toContain("Something private");
  });
});
