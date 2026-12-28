export const MARKDOWN_SERVED_EVENT = "markdown_served";

const DEFAULT_POSTHOG_HOST = "https://us.i.posthog.com";
const CAPTURE_TIMEOUT_MS = 3000;

export type MarkdownTrigger = "md_url" | "accept_header" | "llms_txt";

export type MarkdownServedDetails = {
  /** Canonical page URL that the Markdown represents. */
  sourceUrl: URL;
  /** Public pathname the client requested, such as `/uses.md`. */
  requestedPath: string;
  trigger: MarkdownTrigger;
  /** Omitted for `/llms.txt`, which is recorded before the file is served. */
  statusCode?: number;
  headers: Headers;
};

function projectToken(): string | undefined {
  return process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim() || undefined;
}

export function isMarkdownTrackingEnabled(): boolean {
  return projectToken() !== undefined;
}

function clientIp(headers: Headers): string | null {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip")?.trim() ||
    null
  );
}

/**
 * Record one served Markdown response in PostHog. Does nothing without a
 * project token and never throws, so analytics cannot affect the response.
 * Query strings are left out because they can carry sensitive values.
 */
export async function captureMarkdownServed({
  sourceUrl,
  requestedPath,
  trigger,
  statusCode,
  headers,
}: MarkdownServedDetails): Promise<void> {
  const token = projectToken();
  if (!token) return;

  const ip = clientIp(headers);

  try {
    const endpoint = new URL(
      "/i/v0/e/",
      process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || DEFAULT_POSTHOG_HOST,
    );
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: token,
        event: MARKDOWN_SERVED_EVENT,
        distinct_id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        properties: {
          $process_person_profile: false,
          $current_url: `${sourceUrl.origin}${sourceUrl.pathname}`,
          $host: sourceUrl.host,
          $pathname: sourceUrl.pathname,
          $raw_user_agent: headers.get("user-agent"),
          $ip: ip,
          // Without a client IP, avoid locating the event at this server.
          ...(ip ? {} : { $geoip_disable: true }),
          requested_path: requestedPath,
          markdown_trigger: trigger,
          accept_header: headers.get("accept"),
          status_code: statusCode,
        },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(CAPTURE_TIMEOUT_MS),
    });
    if (!response.ok) {
      console.error(`PostHog rejected ${MARKDOWN_SERVED_EVENT}`, {
        status: response.status,
      });
    }
  } catch (error) {
    console.error(`PostHog could not record ${MARKDOWN_SERVED_EVENT}`, {
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
