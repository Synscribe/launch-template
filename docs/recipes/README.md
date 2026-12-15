# Recipes

Recipes explain how to configure or delete defaults and how to add project-specific capabilities. They are instructions, not runtime modules.

Checklist priority, guidance, and status live only in `docs/launch/checklist.json`. A recipe may explain a longer workflow, but it links back to checklist IDs and never keeps its own completion state.

## Available now

- [`homepage.md`](homepage.md): get the customer brief, give each homepage section one job in the story arc, place real proof, keep one primary action, and test the copy for rambling.
- [`header.md`](header.md): set up the header, its dropdown menus and the phone menu for a client, or turn a menu back into a plain link.
- [`posthog.md`](posthog.md): configure the default client analytics integration or remove it cleanly.
- [`use-cases.md`](use-cases.md): add validated JSON-backed pages, register React or local-file visuals, or remove the default cleanly.
- [`comparisons.md`](comparisons.md): plan and write a short `/vs/<competitor>` page: the sections, the keyword format, what to say and avoid, and how to add or remove one.
- [`blog.md`](blog.md): connect the Wisp-backed blog or remove its routes, feed, dependencies, and navigation.
- [`contact.md`](contact.md): configure the contact delivery adapter, review minimized attribution and abuse controls, test it end to end, or remove it cleanly.
- [`turnstile.md`](turnstile.md): activate the optional Cloudflare Turnstile form protection, reuse it on another form, verify it, or remove it cleanly.
- [`llms-txt.md`](llms-txt.md): replace the root machine-readable index, advertise it through the conditional homepage `Link` header, verify every public target, or remove both surfaces through the documented opt-out.
- [`markdown-negotiation.md`](markdown-negotiation.md): serve generated Markdown through `Accept` negotiation and explicit `.md` aliases, add route-specific overrides only when needed, verify both access paths and Markdown 404s, or remove the feature cleanly.
- [`launch-assets.md`](launch-assets.md): review the gated visual inventory, replace the template launch frames, export exact PNGs, or remove the internal tooling cleanly.
- [`indexnow.md`](indexnow.md): generate or rotate a unique site ownership key, publish its exact root verification file, and decide whether submission automation is worthwhile.

## Later add-ons

- animated route-local sections;
- docs/knowledge base;
- internationalization and hreflang;
- real-user monitoring and performance budgets.

Every recipe must list files changed, environment values, checklist IDs, verification, and complete removal steps. Do not introduce a feature-flag framework.
