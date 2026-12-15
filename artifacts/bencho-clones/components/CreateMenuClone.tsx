"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Faithful clone of Bencho's "liq-create" — a small "+ Create" pill that, on
 * click, liquid-morphs into a floating menu of create options (Document /
 * Spreadsheet / Board / Folder) and collapses back. Rebuilt from the live demo:
 * one white rounded surface that grows from pill → card (framer `layout`),
 * while the "+ Create" trigger crossfades out and the option rows stagger in.
 * Real, operable component — click the pill, pick a row, click away to close.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --cm-surface  pill + card fill     (default: brand --paper, else #fff)
 *   --cm-ink      label / icon colour  (default: brand --ink, else #16171a)
 *   --cm-muted    option icon tint     (default #6b7078)
 *   --cm-hover    row hover wash       (default rgba(16,17,20,.05))
 *   --cm-pill     pill radius          (default 999px)
 *   --cm-radius   card radius          (default 18px)
 *   --cm-shadow   surface shadow       (default soft lift)
 *   --cm-blur     backdrop blur amount (default 0px — set e.g. 14px for glass)
 *   --cm-font     font family          (default: inherits page)
 */

const DECEL = [0.33, 0.55, 0.2, 1] as const; // collapse / settle
const OVERSHOOT = [0.28, 1.4, 0.36, 1] as const; // liquid expand

type Option = { id: string; label: string; icon: JSX.Element };

const S = 16; // icon box
const ic = {
  width: S,
  height: S,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const OPTIONS: Option[] = [
  {
    id: "doc",
    label: "Document",
    icon: (
      <svg {...ic}>
        <path d="M6 3h7l5 5v13H6z" />
        <path d="M13 3v5h5" />
        <path d="M9 13h6M9 16.5h6" />
      </svg>
    ),
  },
  {
    id: "sheet",
    label: "Spreadsheet",
    icon: (
      <svg {...ic}>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M4 10h16M10 4v16" />
      </svg>
    ),
  },
  {
    id: "board",
    label: "Board",
    icon: (
      <svg {...ic}>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M4 10h16M4 15h16M9 4v16M15 4v16" />
      </svg>
    ),
  },
  {
    id: "folder",
    label: "Folder",
    icon: (
      <svg {...ic}>
        <path d="M4 7a2 2 0 0 1 2-2h3l2 2.2h7a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      </svg>
    ),
  },
];

const listVariants = {
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.04 } },
  hide: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
};
const rowVariants = {
  hide: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.26, ease: DECEL } },
};

export default function CreateMenuClone() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const surface: React.CSSProperties = {
    background: "var(--cm-surface, var(--paper, #ffffff))",
    color: "var(--cm-ink, var(--ink, #16171a))",
    boxShadow:
      "var(--cm-shadow, 0 18px 40px -22px rgba(16,17,20,.28), 0 2px 8px -4px rgba(16,17,20,.10))",
    backdropFilter: "blur(var(--cm-blur, 0px))",
    WebkitBackdropFilter: "blur(var(--cm-blur, 0px))",
    fontFamily: "var(--cm-font, inherit)",
    overflow: "hidden",
  };

  return (
    // Centered stage so the card has room to grow in place of the pill.
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 240,
        width: "100%",
      }}
    >
      <div ref={root} style={{ position: "relative" }}>
        <motion.div
          layout
          transition={{ duration: 0.42, ease: open ? OVERSHOOT : DECEL }}
          style={{
            ...surface,
            borderRadius: open ? "var(--cm-radius, 18px)" : "var(--cm-pill, 999px)",
            width: open ? 210 : "auto",
          }}
        >
          <AnimatePresence initial={false} mode="popLayout">
            {!open ? (
              <motion.button
                key="trigger"
                layout="position"
                type="button"
                onClick={() => setOpen(true)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "9px 15px 9px 13px",
                  background: "transparent",
                  border: 0,
                  cursor: "pointer",
                  color: "inherit",
                  fontFamily: "inherit",
                  fontSize: 13,
                  whiteSpace: "nowrap",
                }}
              >
                <svg {...ic} width={15} height={15}>
                  <path d="M12 5v14M5 12h14" />
                </svg>
                {picked ? OPTIONS.find((o) => o.id === picked)?.label : "Create"}
              </motion.button>
            ) : (
              <motion.div
                key="menu"
                layout="position"
                variants={listVariants}
                initial="hide"
                animate="show"
                exit="hide"
                style={{ padding: 6, display: "flex", flexDirection: "column", gap: 2 }}
              >
                {OPTIONS.map((o) => (
                  <motion.button
                    key={o.id}
                    type="button"
                    variants={rowVariants}
                    onClick={() => {
                      setPicked(o.id);
                      setOpen(false);
                    }}
                    onMouseEnter={() => setHover(o.id)}
                    onMouseLeave={() => setHover((h) => (h === o.id ? null : h))}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 11,
                      padding: "8px 10px",
                      width: "100%",
                      textAlign: "left",
                      border: 0,
                      borderRadius: 9,
                      cursor: "pointer",
                      color: "inherit",
                      fontFamily: "inherit",
                      fontSize: 13,
                      background:
                        hover === o.id ? "var(--cm-hover, rgba(16,17,20,.05))" : "transparent",
                      transition: "background .14s ease",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        color: "var(--cm-muted, #6b7078)",
                        flex: "none",
                      }}
                    >
                      {o.icon}
                    </span>
                    {o.label}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
