import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { captureMarkdownServed } from "./markdown-analytics";

function details(headers: Record<string, string> = {}) {
  return {
    sourceUrl: new URL("https://example.com/uses?email=private@example.com"),
    requestedPath: "/uses.md",
    trigger: "md_url" as const,
    statusCode: 200,
    headers: new Headers(headers),
  };
}

describe("captureMarkdownServed", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset().mockResolvedValue(new Response("{}"));
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN", "phc_test");
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_HOST", "https://eu.i.posthog.com/");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("sends nothing without a project token", async () => {
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN", "");
    await captureMarkdownServed(details());
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends the path, user agent, and client IP without the query", async () => {
    await captureMarkdownServed(
      details({
        "user-agent": "ClaudeBot/1.0",
        "x-forwarded-for": "203.0.113.7, 10.0.0.1",
      }),
    );

    const [url, options] = fetchMock.mock.calls[0];
    expect(String(url)).toBe("https://eu.i.posthog.com/i/v0/e/");
    expect(options.body).not.toContain("private@example.com");
    const body = JSON.parse(options.body);
    expect(body).toMatchObject({
      api_key: "phc_test",
      event: "markdown_served",
      properties: {
        $process_person_profile: false,
        $pathname: "/uses",
        $raw_user_agent: "ClaudeBot/1.0",
        $ip: "203.0.113.7",
        requested_path: "/uses.md",
        markdown_trigger: "md_url",
        status_code: 200,
      },
    });
    expect(body.distinct_id).toBeTruthy();
    expect(body.properties).not.toHaveProperty("$geoip_disable");
  });

  it("disables location lookup when the client IP is unknown", async () => {
    await captureMarkdownServed(details());
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.properties).toMatchObject({ $ip: null, $geoip_disable: true });
  });

  it("swallows delivery failures", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock.mockRejectedValue(new Error("offline"));
    await expect(captureMarkdownServed(details())).resolves.toBeUndefined();
  });
});
