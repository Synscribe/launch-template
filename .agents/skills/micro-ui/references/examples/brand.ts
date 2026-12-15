/**
 * ─── THE ONE FILE YOU EDIT PER BRAND ─────────────────────────────────────
 *
 * Everything else in this kit is brand-agnostic. To take the micro-UI system
 * to another company, copy the kit and rewrite this file from that project's
 * design tokens. Nothing below should be invented — every value here should
 * already exist somewhere in the host project.
 *
 * Accents are named by ROLE, not by hue, so a brand whose palette is purple
 * and orange fills the same three slots without renaming anything downstream:
 *
 *   positive — outcomes, money, resolved, compliant
 *   system   — routing, coverage, infrastructure, "the product working"
 *   human    — people, privacy, delivery, anything with a person behind it
 *   neutral  — resolved but unremarkable
 *
 * Each accent needs three values:
 *   fg    — text/icon colour, must pass contrast on `surface`
 *   tint  — the pale wash behind fg (pill fills, plate grounds)
 *   solid — the saturated fill (waveform bars, progress, filled dots)
 *
 * Typography is deliberately absent: the visuals inherit the page's font, so
 * they pick up the host brand's typeface with no configuration.
 *
 * This project's source of truth is the token block in src/app/globals.css.
 * Every slot below points at a CSS variable rather than a literal hex, so a
 * client token swap reaches the visuals with no edit here. Do not paste a hex
 * into this file — that is how a project ends up with a second palette.
 *
 * ─── TRAP: framer-motion cannot interpolate `var()` ───────────────────────
 *
 * A `var(--token)` colour resolves correctly for any static style, but an
 * `animate={{ color: … }}` between two of them SNAPS instead of tweening.
 * For an animated colour change, either cross-fade two stacked layers by
 * opacity, or animate opacity on a tinted overlay. See motion-system.md.
 *
 * ─── THREE TOKENS THIS TEMPLATE DOES NOT YET HAVE ─────────────────────────
 *
 * The template palette has one accent hue with text-grade contrast (signal),
 * so three derived steps are missing. Add them to the token block in
 * globals.css before first use — do not define them here, because other
 * components will want them too:
 *
 *   --mint-deep   a dark mint that passes contrast on paper   (~#2f6b52)
 *   --signal-soft a pale signal wash for tint fills           (~#fbe4dc)
 *   --ink-soft    a step lighter than --ink-faint, for
 *                 inactive state and connector lines          (~#b9beba)
 *
 * Until they exist, the slots marked below resolve to nothing. Derive the
 * real values from the client's palette, not from the suggestions above.
 */

/**
 * `emphasis` is the one role that carries the visual's POINT — the refused
 * field, the missing source, the thing a reader should notice. Most products
 * have exactly one. Keep it rare: an accent spent everywhere marks nothing.
 */
export type AccentRole = "positive" | "system" | "human" | "neutral" | "emphasis";

export type Accent = { fg: string; tint: string; solid: string };

export const BRAND: {
  accents: Record<AccentRole, Accent>;
  ink: string;
  body: string;
  muted: string;
  faint: string;
  line: string;
  inset: string;
  surface: string;
  plate: { maxWidth: string; radius: string; shadow: string };
  /**
   * The interface scale INSIDE a visual. These are the kit's defaults, not a
   * law — check them against the client's page. A page running 60 → 11px and a
   * visual running 15 → 9px are two different companies.
   */
  type: {
    title: number;
    row: number;
    meta: number;
    micro: number;
    /** Tracking tightens as size grows. Measure the client's own ladder. */
    tracking: (size: number) => string;
  };
  /**
   * `null` is the DEFAULT for a new client, not the exception — see
   * `references/brand-adoption.md`. Photography never transfers.
   */
  ground: { src: string; scrim: string; radius: string; minPx: number } | null;
  /**
   * MEASURE THIS FROM THE CLIENT'S OWN PAGE — see
   * `references/motion-contract.md` and `scripts/dissect-motion.js`.
   * The kit's defaults are the kit's, not a client's.
   */
  motion: {
    /** The page's dominant easing curve. */
    ease: readonly [number, number, number, number];
    /** Seconds between siblings in a cascade. */
    stagger: number;
    /** How a thing enters. Measure whether the page SCALES or TRANSLATES. */
    reveal: { from: { opacity: number; scale?: number; y?: number }; blurPx: number };
    /** Seconds, by job. A phase must never be shorter than the job inside it. */
    durations: {
      hover: number;
      colour: number;
      layout: number;
      morph: number;
      disclosure: number;
    };
    /** Shortest dwell that reads as a state rather than a flicker, in ms. */
    minDwellMs: number;
  };
} = {
  accents: {
    // mint family — completion and supporting emphasis
    positive: {
      fg: "var(--mint-deep)", // TODO_CLIENT_TOKEN: add --mint-deep to globals.css
      tint: "var(--mint)",
      solid: "var(--mint-strong)",
    },
    // ink family — routing, coverage, infrastructure
    system: {
      fg: "var(--ink-muted)",
      tint: "var(--muted)",
      solid: "var(--ink-faint)",
    },
    // signal family — the primary accent, people and delivery
    human: {
      fg: "var(--signal-strong)",
      tint: "var(--signal-soft)", // TODO_CLIENT_TOKEN: add --signal-soft to globals.css
      solid: "var(--signal)",
    },
    neutral: {
      fg: "var(--ink-faint)",
      tint: "var(--muted)",
      solid: "var(--ink-soft)", // TODO_CLIENT_TOKEN: add --ink-soft to globals.css
    },
    // The one accent that marks the visual's POINT — the refused field, the
    // missing source. Keep it rare: spent everywhere, it marks nothing.
    emphasis: {
      fg: "var(--accent-deep)", // TODO_CLIENT_TOKEN
      tint: "var(--accent-tint)", // TODO_CLIENT_TOKEN
      solid: "var(--accent)", // TODO_CLIENT_TOKEN
    },
  },

  ink: "var(--ink)", // primary text
  body: "var(--ink-muted)", // running copy inside a plate
  muted: "var(--ink-faint)", // secondary text
  faint: "var(--ink-soft)", // inactive state, connectors — TODO_CLIENT_TOKEN
  line: "var(--line)", // borders, dividers
  inset: "var(--muted)", // inset panels inside the plate
  surface: "var(--paper)", // the plate itself

  /**
   * TODO_CLIENT_MOTION — run `scripts/dissect-motion.js` against the client's
   * page and replace every value below. The defaults here are the kit's own
   * and WILL look foreign beside a real page: when arm5-kuote.html was
   * measured, its stagger was 0.06s against the kit's 0.14s, and its reveals
   * carried no blur at all against the kit's 6-7px.
   *
   * Measure three things in particular:
   *   - does the page SCALE or TRANSLATE on reveal (and from what origin)
   *   - is there any blur (most measured pages use none)
   *   - the stagger, usually written in the page's JS as `i * <n>`
   */
  motion: {
    durations: { colour: 0.18, disclosure: 0.45, hover: 0.18, layout: 0.35, morph: 0.5 },
    ease: [0.22, 1, 0.36, 1] as const,
    minDwellMs: 900,
    reveal: { blurPx: 6, from: { opacity: 0, y: 8 } },
    stagger: 0.14,
  },

  type: {
    title: 17,
    row: 13,
    meta: 11,
    micro: 9.5,
    tracking: (size: number) => `${-(0.006 + (Math.max(size, 11) - 11) * 0.00053).toFixed(4)}em`,
  },

  // A new client has no photography until someone measures that it does.
  ground: null,

  plate: {
    maxWidth: "420px",
    radius: "var(--radius-card)",
    shadow: "var(--shadow-card)",
  },
};
