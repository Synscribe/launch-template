"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Faithful clone of Bencho's "Seek" — an expanding search bar. At rest it's a
 * 48px white circle holding a lens glyph; tap it and the skin stretches
 * symmetrically into a pill, the field fades in, and the caret lands. Measured
 * from the live demo (sek-skin 48→240, radius 24, lens viewBox 0 0 18 18 with a
 * r5.4 ring + M11.6 11.6→15.4 15.4 handle). Bencho's block stops at the bar;
 * per the brief this one keeps going — typing filters a real in-memory list,
 * each row revealing with a stagger and the matched span highlighted. Like the
 * rest of the bench these are operable components, not loops.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --sr-surface  pill + panel fill   (default: brand --paper, else #fff)
 *   --sr-ink      query text + lens   (default: brand --ink,   else #16171a)
 *   --sr-muted    placeholder / meta  (default #8a9099)
 *   --sr-line     hairline divider    (default #ececef)
 *   --sr-accent   highlight wash      (default: brand --ink)   — monochrome
 *   --sr-radius   pill / circle round (default 24px)
 *   --sr-font     font family         (default: inherits page)
 */

const DECEL = [0.33, 0.55, 0.2, 1] as const;
const OVERSHOOT = [0.28, 1.4, 0.36, 1] as const;

const COLLAPSED = 48;
const PILL_W = 304;

type Entry = { label: string; kind: string };
const INDEX: Entry[] = [
  { label: "Account settings", kind: "Page" },
  { label: "Billing & invoices", kind: "Page" },
  { label: "Keyboard shortcuts", kind: "Help" },
  { label: "Export to CSV", kind: "Action" },
  { label: "Two-factor authentication", kind: "Security" },
  { label: "Invite teammates", kind: "Action" },
  { label: "Notification preferences", kind: "Page" },
  { label: "API reference", kind: "Docs" },
  { label: "Appearance & theme", kind: "Page" },
  { label: "Delete workspace", kind: "Danger" },
];

function Lens() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx="7.6" cy="7.6" r="5.4" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M11.6 11.6 L15.4 15.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Splits a label around the matched query and wraps the hit in a highlight. */
function Highlighted({ text, q }: { text: string; q: string }) {
  const at = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark
        style={{
          background:
            "color-mix(in srgb, var(--sr-accent, var(--ink, #16171a)) 13%, transparent)",
          color: "inherit",
          fontWeight: 600,
          borderRadius: 4,
          padding: "0 1px",
        }}
      >
        {text.slice(at, at + q.length)}
      </mark>
      {text.slice(at + q.length)}
    </>
  );
}

const SHADOW =
  "0 20px 44px -28px rgba(16,17,20,.22), 0 2px 8px -5px rgba(16,17,20,.10)";

export default function SearchClone() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const matches = q.trim()
    ? INDEX.filter((e) => e.label.toLowerCase().includes(q.trim().toLowerCase()))
    : [];
  const showPanel = open && q.trim().length > 0;

  const expand = () => {
    setOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  };
  const collapse = () => {
    setOpen(false);
    setQ("");
  };

  // Close when the pointer leaves the whole component, if nothing's typed.
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node) && !q.trim()) collapse();
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [open, q]);

  return (
    <div
      ref={rootRef}
      style={{
        display: "flex",
        justifyContent: "center",
        fontFamily: "var(--sr-font, inherit)",
      }}
    >
      <motion.div
        // The skin: a circle that stretches to a pill, anchored at centre.
        initial={false}
        animate={{ width: open ? PILL_W : COLLAPSED }}
        transition={{ duration: 0.34, ease: open ? OVERSHOOT : DECEL }}
        style={{
          position: "relative",
          height: COLLAPSED,
          borderRadius: "var(--sr-radius, 24px)",
          background: "var(--sr-surface, var(--paper, #ffffff))",
          boxShadow: SHADOW,
          display: "flex",
          alignItems: "center",
          overflow: "visible",
        }}
      >
        <button
          type="button"
          onClick={() => (open ? collapse() : expand())}
          aria-label={open ? "Close search" : "Open search"}
          style={{
            flex: "none",
            width: COLLAPSED,
            height: COLLAPSED,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "transparent",
            border: 0,
            padding: 0,
            cursor: "pointer",
            color: "var(--sr-ink, var(--ink, #16171a))",
            opacity: 0.66,
          }}
        >
          <Lens />
        </button>

        <input
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Escape") collapse();
          }}
          placeholder="Search"
          style={{
            flex: 1,
            minWidth: 0,
            height: COLLAPSED,
            paddingRight: 8,
            border: 0,
            outline: "none",
            background: "transparent",
            fontFamily: "inherit",
            fontSize: 16,
            color: "var(--sr-ink, var(--ink, #16171a))",
            // Field only lives while the pill is open.
            opacity: open ? 1 : 0,
            pointerEvents: open ? "auto" : "none",
            transition: "opacity .18s ease",
          }}
        />

        <AnimatePresence>
          {open && q && (
            <motion.button
              type="button"
              onClick={() => {
                setQ("");
                inputRef.current?.focus();
              }}
              aria-label="Clear"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.2, ease: OVERSHOOT }}
              style={{
                flex: "none",
                width: 30,
                height: 30,
                marginRight: 9,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 999,
                border: 0,
                cursor: "pointer",
                background:
                  "color-mix(in srgb, var(--sr-ink, var(--ink, #16171a)) 7%, transparent)",
                color: "var(--sr-muted, #8a9099)",
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                <path
                  d="M2.5 2.5 L9.5 9.5 M9.5 2.5 L2.5 9.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Results dropdown, anchored under the pill. */}
        <AnimatePresence>
          {showPanel && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.985 }}
              transition={{ duration: 0.26, ease: DECEL }}
              style={{
                position: "absolute",
                top: "calc(100% + 8px)",
                left: 0,
                right: 0,
                borderRadius: 18,
                background: "var(--sr-surface, var(--paper, #ffffff))",
                boxShadow: SHADOW,
                padding: 6,
                overflow: "hidden",
              }}
            >
              {matches.length === 0 ? (
                <div
                  style={{
                    padding: "14px 12px",
                    fontSize: 14,
                    color: "var(--sr-muted, #8a9099)",
                  }}
                >
                  No matches for &ldquo;{q.trim()}&rdquo;
                </div>
              ) : (
                matches.map((e, i) => (
                  <motion.div
                    key={e.label}
                    initial={{ opacity: 0, y: 7 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: DECEL, delay: i * 0.035 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 11,
                      padding: "9px 10px",
                      borderRadius: 12,
                      cursor: "pointer",
                    }}
                    whileHover={{
                      backgroundColor:
                        "color-mix(in srgb, var(--sr-ink, var(--ink, #16171a)) 5%, transparent)",
                    }}
                  >
                    <span
                      style={{
                        flex: "none",
                        color: "var(--sr-ink, var(--ink, #16171a))",
                        opacity: 0.5,
                        display: "flex",
                      }}
                    >
                      <Lens />
                    </span>
                    <span
                      style={{
                        flex: 1,
                        minWidth: 0,
                        fontSize: 15,
                        color: "var(--sr-ink, var(--ink, #16171a))",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      <Highlighted text={e.label} q={q.trim()} />
                    </span>
                    <span
                      style={{
                        flex: "none",
                        fontSize: 12,
                        letterSpacing: 0.2,
                        color: "var(--sr-muted, #8a9099)",
                      }}
                    >
                      {e.kind}
                    </span>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
