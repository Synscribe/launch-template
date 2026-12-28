# PostHog: configure or remove

PostHog is present by default through Next.js `instrumentation-client`. It is inactive when no project token exists. This is environment configuration, not a template feature flag.

## Configure

1. Set `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` in the deployment environment.
2. Confirm the project belongs to the client and production environment.
3. Decide consent, cookies, session replay, surveys, retention, and staff/internal exclusions for the client's markets.
4. Define a small event plan. The contact form identifies a lead by email, name, company and website, and the privacy page says so. Never send the message or any other form value.
5. Verify pageviews and named conversion events in production.
6. Mark `ANALYTICS-01` as `done` after the production checks pass.

Implementation: `src/instrumentation-client.ts` follows PostHog's current Next.js client setup. If a Content Security Policy is added, allow the configured PostHog endpoints or use a reviewed reverse proxy.

## Track Markdown requests from AI agents

When a project token is set and Markdown negotiation is kept, the server records a `markdown_served` event each time it returns a Markdown body. It covers `.md` URLs, canonical URLs requested with `Accept: text/markdown`, and `/llms.txt`. There is no separate switch.

| Property           | Value                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------- |
| `$pathname`        | Canonical page path, such as `/uses`                                                  |
| `requested_path`   | Path the client requested, such as `/uses.md`                                         |
| `$raw_user_agent`  | Full user agent                                                                       |
| `$ip`              | Client IP address                                                                     |
| `markdown_trigger` | `md_url`, `accept_header`, or `llms_txt`                                              |
| `accept_header`    | The request's `Accept` header                                                         |
| `status_code`      | Page status. Missing pages return a Markdown body with `404`. Not set for `/llms.txt` |

In PostHog, filter Activity or an insight by the `markdown_served` event, then break it down by `$raw_user_agent` or `$pathname`.

Before relying on the data:

- If the project discards client IP data, PostHog may not store `$ip`. Review that project setting, and cover user agent and IP collection in the privacy policy.
- The IP comes from `x-forwarded-for`, then `x-real-ip`. The hosting platform or proxy must set these headers from the real connection, otherwise a client can forge them. If another proxy sits in front of the host, confirm the value is the visitor's address.
- User agents can also be forged. Treat a bot name as a claim until its IP matches the operator's published ranges.
- A crawler that requests ordinary HTML receives HTML and creates no event, even when its user agent names an AI agent.
- Markdown responses use `Cache-Control: no-store` while a token is set, so cached copies do not hide visits. A CDN rule that overrides this header would cause undercounting.
- `HEAD` requests and redirects are not counted. Query strings are never sent.
- `pnpm launch:audit` creates events with the user agent `launch-template-audit/1.0`. Exclude it from reports.

Events are anonymous and each has a new `distinct_id`, so use event counts rather than unique users. They are sent after the response, so a PostHog failure cannot delay or break a page.

Implementation: `src/lib/markdown-analytics.ts`, called by `src/app/api/agent-markdown/route.ts` for pages and `src/proxy.ts` for `/llms.txt`. It uses PostHog's capture API directly and needs no extra package.

## Remove

1. Delete `src/instrumentation-client.ts`, `src/lib/markdown-analytics.ts`, and its test. Remove the `captureMarkdownServed` and `isMarkdownTrackingEnabled` calls and their test coverage from `src/app/api/agent-markdown`. Remove the `/llms.txt` branch, matcher entry, and test from `src/proxy.ts` and `src/proxy.test.ts`.
2. Remove `posthog-js` from `package.json` and reinstall dependencies.
3. Remove PostHog environment values from `.env.example` and the deployment.
4. Remove analytics-specific CSP/proxy rules and event calls, if any.
5. Update `docs/features.md` and mark `ANALYTICS-01` as `not_applicable`.
6. Run `pnpm check`, `pnpm build`, and the launch audit.

Do not replace the integration with an `ENABLE_POSTHOG` flag.
