"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/**
 * Faithful clone of Bencho's "Checklist" — a white rounded card of task rows,
 * each a rounded-square checkbox + label; the last row is a muted "Add new task"
 * affordance. Rebuilt from the live demo. Unlike the micro-ui loops these are
 * real, operable components (you click them), because that's what a website uses.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --ck-surface  card fill        (default: brand --paper, else #fff)
 *   --ck-radius   card radius      (default 22px)
 *   --ck-ink      task text        (default: brand --ink)
 *   --ck-muted    done/placeholder (default #9aa0a8)
 *   --ck-line     checkbox border  (default #dcdee3)
 *   --ck-accent   checked fill     (default: brand --ink)
 *   --ck-check    tick colour      (default #fff)
 *   --ck-font     font family      (default: inherits page)
 */

const DECEL = [0.33, 0.55, 0.2, 1] as const;

type Item = { id: number; text: string; done: boolean };
const SEED: Item[] = [
  { id: 1, text: "Book the studio", done: false },
  { id: 2, text: "Send the estimate", done: false },
  { id: 3, text: "Pick a typeface", done: false },
];

function Box({ done }: { done: boolean }) {
  return (
    <span style={{ position: "relative", width: 21, height: 21, flex: "none" }}>
      <motion.span
        style={{ position: "absolute", inset: 0, borderRadius: 6, border: "1.6px solid", boxSizing: "border-box" }}
        animate={{
          backgroundColor: done ? "var(--ck-accent, var(--ink, #16171a))" : "rgba(255,255,255,0)",
          borderColor: done ? "var(--ck-accent, var(--ink, #16171a))" : "var(--ck-line, #dcdee3)",
        }}
        transition={{ duration: 0.22, ease: DECEL }}
      />
      <motion.span
        style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
        initial={false}
        animate={{ opacity: done ? 1 : 0, scale: done ? 1 : 0.5 }}
        transition={{ type: "spring", stiffness: 420, damping: 20 }}
      >
        <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden>
          <path
            d="M3 7.3l2.8 2.8L11 4.2"
            stroke="var(--ck-check, #fff)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.span>
    </span>
  );
}

const rowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 14,
  width: "100%",
  padding: "10px 12px",
  background: "transparent",
  border: 0,
  cursor: "pointer",
  textAlign: "left",
};

export default function ChecklistClone() {
  const [items, setItems] = useState<Item[]>(SEED);
  const [nextId, setNextId] = useState(4);
  const toggle = (id: number) =>
    setItems((it) => it.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  const add = () => {
    setItems((it) => [...it, { id: nextId, text: "New task", done: false }]);
    setNextId((n) => n + 1);
  };

  return (
    <div
      style={{
        width: 300,
        borderRadius: "var(--ck-radius, 22px)",
        background: "var(--ck-surface, var(--paper, #ffffff))",
        padding: "10px 10px",
        boxShadow: "0 20px 44px -28px rgba(16,17,20,.18), 0 2px 8px -5px rgba(16,17,20,.08)",
        fontFamily: "var(--ck-font, inherit)",
      }}
    >
      {items.map((i) => (
        <button key={i.id} onClick={() => toggle(i.id)} style={rowStyle}>
          <Box done={i.done} />
          <span
            style={{
              position: "relative",
              fontSize: 15,
              color: i.done ? "var(--ck-muted, #9aa0a8)" : "var(--ck-ink, var(--ink, #16171a))",
            }}
          >
            {i.text}
            <motion.span
              aria-hidden
              initial={false}
              animate={{ scaleX: i.done ? 1 : 0 }}
              transition={{ duration: 0.3, ease: DECEL }}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: "54%",
                height: 1.5,
                background: "currentColor",
                transformOrigin: "left",
                borderRadius: 2,
              }}
            />
          </span>
        </button>
      ))}
      <button onClick={add} style={rowStyle}>
        <span
          style={{
            width: 21,
            height: 21,
            borderRadius: 6,
            border: "1.6px solid var(--ck-line, #dcdee3)",
            flex: "none",
            boxSizing: "border-box",
          }}
        />
        <span style={{ fontSize: 15, color: "var(--ck-muted, #9aa0a8)" }}>Add new task</span>
      </button>
    </div>
  );
}
