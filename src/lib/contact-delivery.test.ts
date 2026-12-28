import { afterEach, describe, expect, it, vi } from "vitest";

import type { ContactSubmission } from "@/lib/contact";

import { env } from "@/config/env";

import {
  mailSender,
  mailSenderName,
  renderContactEmail,
} from "./contact-delivery";

const submission: ContactSubmission = {
  name: "Raymond <script>alert(1)</script>",
  email: "raymond@example.com",
  company: "Synscribe",
  website: "https://example.com/",
  message: "Please rebuild <b>this website</b>.",
  attribution: {
    referrerUrl: "https://google.com/",
    referrerDomain: "google.com",
    firstVisitUrl: "https://example.com/uses?utm_source=google",
    firstVisitAt: "2026-08-20T10:00:00.000Z",
    firstUtm: {
      source: "google",
      medium: null,
      campaign: null,
      term: null,
      content: null,
    },
    recentPages: ["https://example.com/uses", "https://example.com/contact"],
  },
};

afterEach(() => vi.unstubAllEnvs());

describe("mail sender", () => {
  it("names the sender and tags the subject", () => {
    vi.stubEnv("MAIL_SENDER_NAME", "Acme");

    expect(mailSender("Shared <mail@example.com>")).toEqual({
      name: "Acme",
      address: "mail@example.com",
    });
    expect(mailSender("mail@example.com").address).toBe("mail@example.com");
    expect(renderContactEmail(submission).subject).toMatch(/^\[Acme\] /);
  });

  it("uses the site's domain when the name is empty", () => {
    vi.stubEnv("MAIL_SENDER_NAME", "  ");

    expect(mailSenderName()).toBe(
      new URL(env.siteUrl).host.replace(/^www\./, ""),
    );
  });

  it("keeps line breaks out of email headers", () => {
    vi.stubEnv("MAIL_SENDER_NAME", "Acme\r\nBcc: someone@example.com");

    expect(mailSenderName()).not.toMatch(/[\r\n]/);
  });
});

describe("contact email", () => {
  it("escapes submitted HTML and keeps useful attribution", () => {
    const email = renderContactEmail(submission);

    expect(email.subject).not.toContain("\n");
    expect(email.html).not.toContain("<script>");
    expect(email.html).not.toContain("<b>this website</b>");
    expect(email.html).toContain("&lt;script&gt;");
    expect(email.text).toContain("UTM source:\ngoogle");
    expect(email.text).toContain("https://example.com/contact");
  });
});
