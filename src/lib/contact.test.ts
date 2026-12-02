import { afterEach, describe, expect, it, vi } from "vitest";

import { parseContactPayload, validateContactFields } from "./contact";

const validFields = {
  name: "Raymond Yeh",
  email: "raymond@example.com",
  company: "Synscribe",
  phone: "+1 (555) 010-2030",
  message: "We run three excavators and want to try remote operation.",
};

describe("contact validation", () => {
  afterEach(() => vi.useRealTimers());

  it("normalizes a valid submission", () => {
    const result = validateContactFields(validFields);

    expect(result.fieldErrors).toEqual({});
    expect(result.data?.phone).toBe("+1 (555) 010-2030");
  });

  it("accepts a blank phone number and rejects a malformed one", () => {
    expect(
      validateContactFields({ ...validFields, phone: "" }).fieldErrors,
    ).toEqual({});
    expect(
      validateContactFields({ ...validFields, phone: "call me" }).fieldErrors,
    ).toMatchObject({ phone: expect.any(String) });
  });

  it("returns field-specific errors", () => {
    const result = validateContactFields({
      ...validFields,
      name: "x",
      email: "not-an-email",
      message: "short",
    });

    expect(result.data).toBeNull();
    expect(result.fieldErrors).toMatchObject({
      name: expect.any(String),
      email: expect.any(String),
      message: expect.any(String),
    });
  });

  it("keeps only same-origin attribution and approved UTM values", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-20T12:00:00.000Z"));

    const result = parseContactPayload(
      {
        ...validFields,
        elapsedMs: 5_000,
        companyWebsite: "",
        turnstileToken: "single-use-token",
        attribution: {
          referrerUrl: "https://private:secret@google.com/search?q=private",
          firstVisitUrl:
            "https://example.com/uses?utm_source=google&private=value",
          firstVisitAt: "2026-08-20T10:00:00.000Z",
          recentPages: [
            "https://malicious.example/steal",
            "https://example.com/blog?token=private",
            "https://example.com/contact",
          ],
        },
      },
      "https://example.com",
    );

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.submission.attribution).toMatchObject({
      referrerUrl: "https://google.com/search",
      referrerDomain: "google.com",
      firstVisitUrl: "https://example.com/uses?utm_source=google",
      firstUtm: { source: "google" },
      recentPages: ["https://example.com/blog", "https://example.com/contact"],
    });
  });

  it("rejects unexpected fields", () => {
    expect(
      parseContactPayload(
        { ...validFields, role: "admin" },
        "https://example.com",
      ),
    ).toMatchObject({ ok: false, error: "Unexpected form fields." });
  });
});
