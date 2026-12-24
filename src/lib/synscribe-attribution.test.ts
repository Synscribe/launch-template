import { describe, expect, it } from "vitest";

import { synscribeAttributionUrl } from "./synscribe-attribution";

describe("synscribeAttributionUrl", () => {
  it("links to the Synscribe homepage with the site domain and page path", () => {
    const url = new URL(
      synscribeAttributionUrl("https://www.example.com", "/uses/some-page"),
    );

    expect(url.origin + url.pathname).toBe("https://www.synscribe.com/");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      utm_source: "example.com",
      utm_medium: "referral",
      utm_campaign: "powered_by_synscribe",
      utm_content: "/uses/some-page",
    });
  });

  it("keeps the homepage path and a domain without www", () => {
    const params = new URL(synscribeAttributionUrl("https://example.com", "/"))
      .searchParams;

    expect(params.get("utm_source")).toBe("example.com");
    expect(params.get("utm_content")).toBe("/");
  });
});
