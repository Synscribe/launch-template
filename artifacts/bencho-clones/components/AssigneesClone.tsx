"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Faithful clone of Bencho's "Assignees" picker (slug `picker`). A white pill
 * trigger shows the stack of currently-assigned faces + a chevron; clicking it
 * drops a white rounded card listing people (gradient orb avatar · name · role ·
 * a rounded-square checkbox). Toggling a person checks/unchecks the row and the
 * pill's face-stack magnetically gains or sheds that face. Rebuilt from the live
 * demo's measured values (card 264/r20, row 48/r14, avatar 32, face 28 w/2px ring
 * & 18px overlap, mark 18/r6, name 13, role 11). Real operable component — you
 * click it — because that's what a website uses.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --as-surface   pill + card fill   (default: brand --paper, else #fff)
 *   --as-radius    card radius        (default 20px)
 *   --as-pill      pill radius        (default 20px)
 *   --as-ink       name text          (default: brand --ink, else #16171a)
 *   --as-muted     role / placeholder (default #868789)
 *   --as-line      unchecked mark ring(default #dcdee3)
 *   --as-accent    checked mark fill  (default: brand --ink)
 *   --as-check     tick colour        (default #fff)
 *   --as-rowhover  row hover wash     (default #f4f5f6)
 *   --as-ring      face halo colour   (default: matches surface, #fff)
 *   --as-font      font family        (default: inherits page)
 */

const DECEL = [0.33, 0.55, 0.2, 1] as const;
const POP = [0.28, 1.4, 0.36, 1] as const;

const FACE = 28; // pill face diameter
const STEP = 18; // horizontal advance per stacked face (→ 10px overlap)

type Person = { id: number; name: string; role: string; grad: string };

const PEOPLE: Person[] = [
  {
    id: 1,
    name: "Adam Marsh",
    role: "Design",
    grad: "radial-gradient(circle closest-side, #d63cf0 0%, #e351c8 34%, #f07f96 68%, #fbb46e 100%)",
  },
  {
    id: 2,
    name: "Priya Raman",
    role: "Research",
    grad: "radial-gradient(circle closest-side, #3c5df0 0%, #4f7cf0 34%, #5fb0f2 68%, #7fe0f0 100%)",
  },
  {
    id: 3,
    name: "Nora Wilder",
    role: "Engineering",
    grad: "radial-gradient(circle closest-side, #12b5a0 0%, #2fc39a 34%, #7bd88a 68%, #c8ec7a 100%)",
  },
  {
    id: 4,
    name: "Marco Bellini",
    role: "Product",
    grad: "radial-gradient(circle closest-side, #ff4f6e 0%, #ff6a78 34%, #ff9a8a 68%, #ffcf9e 100%)",
  },
];

function Chevron() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="m6 9 6 6 6-6"
        stroke="var(--as-muted, #868789)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Tick() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M20 6 9 17l-5-5"
        stroke="var(--as-check, #fff)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Mark({ on }: { on: boolean }) {
  return (
    <span style={{ position: "relative", width: 18, height: 18, flex: "none" }}>
      <motion.span
        style={{ position: "absolute", inset: 0, borderRadius: 6, boxSizing: "border-box" }}
        animate={{
          backgroundColor: on ? "var(--as-accent, var(--ink, #16171a))" : "rgba(255,255,255,0)",
          boxShadow: on
            ? "inset 0 0 0 1.5px var(--as-accent, #16171a)"
            : "inset 0 0 0 1.5px var(--as-line, #dcdee3)",
        }}
        transition={{ duration: 0.2, ease: DECEL }}
      />
      <motion.span
        style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
        initial={false}
        animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.4 }}
        transition={{ duration: 0.26, ease: POP }}
      >
        <Tick />
      </motion.span>
    </span>
  );
}

export default function AssigneesClone() {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState<number[]>([1, 2]);

  const toggle = (id: number) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  // faces in the pill, ordered by PEOPLE order so the stack stays stable
  const faces = PEOPLE.filter((p) => selected.includes(p.id));
  const railW = faces.length ? (faces.length - 1) * STEP + FACE : FACE;

  return (
    <div
      style={{
        width: 264,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 10,
        fontFamily: "var(--as-font, inherit)",
        color: "var(--as-ink, var(--ink, #16171a))",
      }}
    >
      {/* ── Trigger pill ─────────────────────────────────────────── */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="listbox"
        whileTap={{ scale: 0.97 }}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          height: 44,
          padding: "0 12px 0 8px",
          border: 0,
          cursor: "pointer",
          borderRadius: "var(--as-pill, 20px)",
          background: "var(--as-surface, var(--paper, #ffffff))",
          boxShadow:
            "0 14px 30px -20px rgba(16,17,20,.22), 0 1.5px 5px -3px rgba(16,17,20,.10)",
        }}
      >
        <motion.span
          style={{ position: "relative", height: FACE, flex: "none" }}
          animate={{ width: railW }}
          transition={{ duration: 0.34, ease: DECEL }}
        >
          <AnimatePresence initial={false}>
            {faces.map((p, i) => (
              <motion.span
                key={p.id}
                initial={{ opacity: 0, scale: 0.4, x: i * STEP - 6 }}
                animate={{ opacity: 1, scale: 1, x: i * STEP }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={{ duration: 0.4, ease: POP }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: FACE,
                  height: FACE,
                  borderRadius: 999,
                  zIndex: faces.length - i,
                  background: p.grad,
                  boxShadow: "0 0 0 2px var(--as-ring, var(--as-surface, #fff))",
                }}
              />
            ))}
          </AnimatePresence>
          {faces.length === 0 && (
            <span
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 999,
                boxSizing: "border-box",
                border: "1.5px dashed var(--as-line, #dcdee3)",
              }}
            />
          )}
        </motion.span>
        <motion.span
          style={{ display: "flex" }}
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: DECEL }}
        >
          <Chevron />
        </motion.span>
      </motion.button>

      {/* ── Dropdown card ────────────────────────────────────────── */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.28, ease: DECEL }}
            style={{
              transformOrigin: "top left",
              width: 264,
              boxSizing: "border-box",
              padding: 8,
              borderRadius: "var(--as-radius, 20px)",
              background: "var(--as-surface, var(--paper, #ffffff))",
              boxShadow:
                "0 26px 54px -30px rgba(16,17,20,.26), 0 3px 10px -6px rgba(16,17,20,.10)",
            }}
          >
            {PEOPLE.map((p) => {
              const on = selected.includes(p.id);
              return (
                <motion.button
                  key={p.id}
                  role="option"
                  aria-selected={on}
                  onClick={() => toggle(p.id)}
                  initial={false}
                  whileHover={{ backgroundColor: "var(--as-rowhover, #f4f5f6)" }}
                  transition={{ duration: 0.15, ease: DECEL }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    width: "100%",
                    height: 48,
                    padding: "0 8px",
                    border: 0,
                    cursor: "pointer",
                    textAlign: "left",
                    borderRadius: 14,
                    background: "rgba(255,255,255,0)",
                  }}
                >
                  <span
                    style={{
                      width: 32,
                      height: 32,
                      flex: "none",
                      borderRadius: 999,
                      background: p.grad,
                    }}
                  />
                  <span style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1, minWidth: 0 }}>
                    <span
                      style={{
                        fontSize: 13,
                        lineHeight: "19.5px",
                        color: "var(--as-ink, var(--ink, #16171a))",
                      }}
                    >
                      {p.name}
                    </span>
                    <span style={{ fontSize: 11, lineHeight: "16.5px", color: "var(--as-muted, #868789)" }}>
                      {p.role}
                    </span>
                  </span>
                  <Mark on={on} />
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
