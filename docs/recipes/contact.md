# Contact form: configure, verify, or remove

The `/contact` page is ordinary, deletable code. It server-renders the page and form markup, then uses a small Client Component for validation, submission state, and minimized attribution. Delivery is disabled until every server-only mail value is present.

The canonical launch requirements are `FORM-01` through `FORM-04` in `docs/launch/checklist.json`; `docs/launch/checklist.md` is their generated readable view. Keep rationale and verification changes in the JSON instead of creating another form or privacy checklist.

## Configure delivery

Set these as server-only deployment values. Never prefix them with `NEXT_PUBLIC_`.

```dotenv
MAIL_HOST="smtp.example.com"
MAIL_PORT="587"
MAIL_USER="..."
MAIL_PASS="..."
MAIL_FROM="website@example.com"
CONTACT_TO_EMAIL="reviewed-recipient@example.com"
MAIL_SENDER_NAME="Acme"
```

The account behind these values is a **shared internal resource**: reusing it
across sites we build and operate ourselves is expected. Handing it outward is
not. It must never be committed, written into `.env.example`, pasted into a log
or transcript, or given to a client or a repository we do not control — and
`SEC-02` fails the launch audit when a tracked file carries one of the values.
Once a credential has been exposed that way, rotate it rather than reasoning
about who saw it.

The first six values are required. The form stays visibly unavailable when one is missing, and the production launch audit fails `FORM-01`. There is no believable fallback sender or recipient.

### When several sites share one mail account

Set `MAIL_SENDER_NAME` to the client's name on each site. It does two things:

- **Sender:** the email comes from `Acme <website@example.com>`. Any name written in `MAIL_FROM` is replaced.
- **Subject:** it starts with a tag, such as `[Acme] New website enquiry`, so you can filter by it and each site gets its own thread.

When it is empty, both use the domain in `NEXT_PUBLIC_SITE_URL`, such as `acme.com`.

Some mail apps show the name saved in your contacts for an address and ignore the sender name. If yours does, remove that contact, or give each site its own address, such as `MAIL_FROM="website+acme@example.com"`. Check that your mail provider allows it first.

SMTP delivery lives in `src/lib/contact-delivery.ts`. Replace that adapter when a project uses a transactional email API or CRM, while keeping validation and the route contract stable.

The included success state promises a reply within 1–3 working days. Keep that sentence only when the client can meet it; otherwise replace it with an accurate response expectation before production.

## Attribution kept by the default

`src/lib/visitor-context.ts` uses local browser storage to retain:

- the first same-site landing URL with only `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, and `utm_content`;
- the first external referrer with its query string and fragment removed;
- the first-visit time;
- up to five recent same-site paths with all query strings and fragments removed.

The default context expires after 90 days. The API checks origin, length, allowed campaign fields, and expiry again before sending it. It does not accept arbitrary off-site journey URLs. Form values and attribution are included in the delivery email. After success, `src/lib/lead-analytics.ts` also identifies the visitor in PostHog with their email, name, company and website, then sends `contact_form_submitted`. This lets the team tag a lead and check its visit. The message is never sent to PostHog.

Before production, the approved privacy policy must name the actual fields, browser storage, recipient/provider, purpose, access, retention, and deletion process. Change or remove attribution if the client cannot justify it.

## Validation and abuse controls

- `src/lib/contact.ts` trims and bounds fields, normalizes the optional website, rejects unexpected fields, and sanitizes attribution.
- `src/app/api/contact/route.ts` requires a same-origin request, checks body size and completion time, and returns safe errors.
- A hidden honeypot handles simple bots.
- `src/app/api/contact/_lib/rate-limit.ts` allows five attempts per IP in ten minutes.
- Optional Cloudflare Turnstile stays disabled until both keys are configured; see `docs/recipes/turnstile.md` for its complete file map and verification flow.
- `src/lib/contact-delivery.ts` escapes every submitted value in HTML and uses the submitter only as `replyTo`.

The included rate limit is an in-memory, per-instance baseline. For high traffic, coordinated attacks, or multiple serverless instances, replace it with a durable provider/edge control and document the decision under `FORM-03`. Activate Turnstile only when the actual abuse level and privacy tradeoff justify it.

## Verify

1. Confirm the recipient, the sender address, the sender name and the subject tag are correct for this project. The mail account itself is shared across the sites we operate, so it is the address and its verified domain that must be this client's, not the account.
2. Start from a URL with test UTMs, visit several same-site pages, then submit the form once.
3. Confirm the success and failure states, stated response time, reply path, delivered field values, first landing/UTMs, external referrer, and the final five clean page paths.
4. Confirm the received message did not preserve unrelated or sensitive query values.
5. If PostHog is configured, confirm `contact_form_submitted` arrives on a person with the right email, name, company and website, and that the message text is nowhere in PostHog.
6. Check keyboard behavior, visible focus, labels, field errors, mobile layout, and the form without a delivery configuration.
7. If Turnstile is configured, complete `docs/recipes/turnstile.md` verification in preview and production.
8. Run `pnpm check`, `pnpm build`, and the launch audit. Repeat the audit and an end-to-end delivery test against production, then update `FORM-01` through `FORM-04`.

## Remove

When the project does not use a contact form:

1. Delete `src/app/contact`, `src/app/api/contact`, `src/lib/contact.ts`, `src/lib/contact-delivery.ts`, `src/lib/visitor-context.ts`, and their tests.
2. Remove `VisitorContextTracker` and its `Suspense` wrapper from `src/app/layout.tsx`.
3. Remove `/contact` from `src/config/navigation.tsx`, the header CTA, footer, and `src/app/sitemap.ts`; replace the CTA with a real destination.
4. Remove `nodemailer` and `@types/nodemailer`, then reinstall dependencies.
5. Remove the seven contact mail values and both Turnstile values from `.env.example` and every deployment. Delete `src/lib/turnstile.ts`, its test, and `src/app/contact/_components/turnstile.tsx` when no remaining form uses them.
6. Remove the contact-specific privacy text, replace the `/contact` link in `src/components/legal-template.tsx` with another real way to reach the company, update `docs/features.md`, and mark `FORM-01` through `FORM-04` as `not_applicable`.
7. Run the complete checks and audit every remaining CTA.

Do not retain the form behind an enable/disable flag.
