import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  MARKDOWN_BYPASS_HEADER,
  MARKDOWN_EXPLICIT_HEADER,
  MARKDOWN_SOURCE_HEADER,
} from "@/lib/markdown-routing";

import { GET, HEAD } from "./route";

const { captureMock, trackingMock } = vi.hoisted(() => ({
  captureMock: vi.fn(),
  trackingMock: vi.fn(() => false),
}));

vi.mock("next/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/server")>()),
  after: (callback: () => unknown) => callback(),
}));
vi.mock("@/lib/markdown-analytics", () => ({
  captureMarkdownServed: captureMock,
  isMarkdownTrackingEnabled: trackingMock,
}));

describe("Markdown representation route", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    captureMock.mockReset();
  });

  it("converts the rendered page and preserves its status", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        "<!doctype html><html><body><main><h1>Rendered once</h1><p>Shared copy.</p></main></body></html>",
        {
          status: 200,
          headers: {
            "Cache-Control": "public, max-age=60",
            "Content-Type": "text/html; charset=utf-8",
          },
        },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const response = await GET(
      new NextRequest("https://example.com/api/agent-markdown", {
        headers: { [MARKDOWN_SOURCE_HEADER]: "/" },
      }),
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe(
      "text/markdown; charset=utf-8",
    );
    expect(response.headers.get("vary")).toBe("Accept");
    expect(response.headers.get("cache-control")).toBe("public, max-age=60");
    await expect(response.text()).resolves.toContain("# Rendered once");

    const [, options] = fetchMock.mock.calls[0];
    const headers = options.headers as Headers;
    expect(headers.get("accept")).toBe("text/html");
    expect(headers.get(MARKDOWN_BYPASS_HEADER)).toBe("1");
    expect(captureMock).toHaveBeenCalledOnce();
    expect(captureMock.mock.calls[0][0]).toMatchObject({
      trigger: "accept_header",
      statusCode: 200,
    });
  });

  it("prevents caching while tracking is enabled", async () => {
    trackingMock.mockReturnValueOnce(true);
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("<main><h1>Page</h1></main>", {
          headers: {
            "Cache-Control": "s-maxage=31536000",
            "Content-Type": "text/html",
          },
        }),
      ),
    );

    const response = await GET(
      new NextRequest("https://example.com/api/agent-markdown", {
        headers: { [MARKDOWN_SOURCE_HEADER]: "/" },
      }),
    );

    expect(response.headers.get("cache-control")).toBe("no-store");
  });

  it("keeps a source 404 while returning a Markdown body", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          '<!doctype html><html><body><main><h1>Page not found</h1><p>Choose another page.</p><a href="/sitemap.xml">Sitemap</a></main></body></html>',
          {
            status: 404,
            headers: { "Content-Type": "text/html; charset=utf-8" },
          },
        ),
      ),
    );

    const response = await GET(
      new NextRequest("https://example.com/api/agent-markdown", {
        headers: { [MARKDOWN_SOURCE_HEADER]: "/missing" },
      }),
    );

    expect(response.status).toBe(404);
    expect(await response.text()).toContain("[Sitemap](/sitemap.xml)");
  });

  it("supports bodyless HEAD negotiation", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(null, {
          status: 200,
          headers: { "Content-Type": "text/html; charset=utf-8" },
        }),
      ),
    );

    const response = await HEAD(
      new NextRequest("https://example.com/api/agent-markdown", {
        method: "HEAD",
        headers: { [MARKDOWN_SOURCE_HEADER]: "/" },
      }),
    );

    expect(response.status).toBe(200);
    expect(response.body).toBeNull();
    expect(captureMock).not.toHaveBeenCalled();
    expect(response.headers.get("content-type")).toBe(
      "text/markdown; charset=utf-8",
    );
  });

  it("keeps explicit Markdown aliases across same-origin redirects", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(null, {
          status: 308,
          headers: { Location: "/uses/new?from=old" },
        }),
      ),
    );

    const response = await GET(
      new NextRequest("https://example.com/api/agent-markdown", {
        headers: {
          [MARKDOWN_SOURCE_HEADER]: "/uses/old",
          [MARKDOWN_EXPLICIT_HEADER]: "1",
        },
      }),
    );

    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe("/uses/new.md?from=old");
    expect(captureMock).not.toHaveBeenCalled();
  });

  it("keeps negotiated and external redirect destinations unchanged", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(null, {
          status: 308,
          headers: { Location: "/uses/new" },
        }),
      )
      .mockResolvedValueOnce(
        new Response(null, {
          status: 307,
          headers: { Location: "https://docs.example.org/new" },
        }),
      );
    vi.stubGlobal("fetch", fetchMock);

    const negotiated = await GET(
      new NextRequest("https://example.com/api/agent-markdown", {
        headers: { [MARKDOWN_SOURCE_HEADER]: "/uses/old" },
      }),
    );
    const external = await GET(
      new NextRequest("https://example.com/api/agent-markdown", {
        headers: {
          [MARKDOWN_SOURCE_HEADER]: "/external",
          [MARKDOWN_EXPLICIT_HEADER]: "1",
        },
      }),
    );

    expect(negotiated.headers.get("location")).toBe("/uses/new");
    expect(external.headers.get("location")).toBe(
      "https://docs.example.org/new",
    );
  });

  it("does not expose the internal route without a source path", async () => {
    const response = await GET(
      new NextRequest("https://example.com/api/agent-markdown"),
    );

    expect(response.status).toBe(404);
  });
});
