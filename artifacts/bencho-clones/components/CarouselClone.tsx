"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, PanInfo } from "framer-motion";

/**
 * Faithful clone of Bencho's "Carousel" — a coverflow / fanned-stack of cards.
 * One card sits forward and upright at the centre; its neighbours shrink, tilt
 * away like a hand of playing cards, and settle a touch lower, each drifting on
 * a slow idle float with a glassy sheen. Rebuilt from the live demo (five
 * visible slots: centre ~206×292 @ r20, sides scaled ≈0.83 then ≈0.55, shadow
 * 0 12px 28px -10px rgba(23,24,26,.28)). You advance it by dragging / swiping —
 * the whole stack rubber-bands and snaps — or by the dots / arrow keys; a side
 * card brings itself forward when tapped. Images are replaced with monochrome
 * gradient panels so nothing external is pulled in; the chrome stays monochrome.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --ca-surface   stage background        (default: brand --paper, else #fff)
 *   --ca-ink       labels / shadow base    (default: brand --ink, else #16171a)
 *   --ca-font      font family             (default: inherits page)
 *   --ca-radius    card corner radius      (default 20px)
 *   --ca-card-w    base slide width        (default 206px)
 *   --ca-card-h    base slide height       (default 292px)
 *   --ca-shadow    card shadow colour (rgb)(default 23,24,26)
 *   --ca-sheen     highlight strength 0..1 (default .55)
 *   --ca-dot       active dot              (default: brand --ink, else #16171a)
 *   --ca-dot-muted idle dot                (default #cccfd5)
 */

const DECEL = [0.33, 0.55, 0.2, 1] as const;

// Base geometry — mirrors the measured demo. Tokens override the rendered box;
// the layout maths below are tuned to these defaults.
const CARD_W = 206;
const CARD_H = 292;
const SPREAD_1 = 120; // peek of the first neighbour (px)
const SPREAD_2 = 215; // peek of the second neighbour (px)

type Slide = { kicker: string; title: string; panel: string };

// Monochrome gradient panels — distinct charcoals, no external media.
const SLIDES: Slide[] = [
  { kicker: "Series 01", title: "Northwall", panel: "linear-gradient(152deg,#15161a 0%,#3a3e46 100%)" },
  { kicker: "Series 02", title: "Green Paint", panel: "linear-gradient(152deg,#2a2d33 0%,#595f69 100%)" },
  { kicker: "Series 03", title: "Red Procession", panel: "linear-gradient(152deg,#101113 0%,#2e3137 100%)" },
  { kicker: "Series 04", title: "Snow Flag", panel: "linear-gradient(152deg,#33373e 0%,#6a7180 100%)" },
  { kicker: "Series 05", title: "Low Ridge", panel: "linear-gradient(152deg,#1c1e22 0%,#44484f 100%)" },
  { kicker: "Series 06", title: "After Dark", panel: "linear-gradient(152deg,#0d0e10 0%,#262a31 100%)" },
];

// Position for a slide at signed distance d from the active one.
function place(d: number) {
  const a = Math.abs(d);
  const sign = d < 0 ? -1 : 1;
  const x = sign * (a <= 1 ? SPREAD_1 * a : SPREAD_2 + (a - 2) * (SPREAD_2 - SPREAD_1));
  const scale = a === 0 ? 1 : a === 1 ? 0.83 : a === 2 ? 0.56 : 0.42;
  const rotate = a === 0 ? 0 : sign * (6 + (a - 1) * 2); // fan, like a hand of cards
  const y = a * 8;
  const opacity = a <= 2 ? 1 : 0;
  const z = 100 - a * 20;
  const blur = a >= 2 ? 1.2 : 0;
  return { x, y, scale, rotate, opacity, z, blur };
}

function Card({ slide, dim }: { slide: Slide; dim: number }) {
  return (
    <div
      style={{
        position: "relative",
        width: "var(--ca-card-w, 206px)",
        height: "var(--ca-card-h, 292px)",
        borderRadius: "var(--ca-radius, 20px)",
        background: slide.panel,
        boxShadow: "0 12px 28px -10px rgba(var(--ca-shadow, 23,24,26), .28)",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      {/* glassy sheen — a soft diagonal highlight, monochrome */}
      <span
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          background:
            "radial-gradient(120% 80% at 22% 8%, rgba(255,255,255,calc(var(--ca-sheen, .55) * .9)) 0%, rgba(255,255,255,0) 42%), linear-gradient(180deg, rgba(255,255,255,0) 55%, rgba(0,0,0,.34) 100%)",
          mixBlendMode: "soft-light",
          pointerEvents: "none",
        }}
      />
      {/* legibility floor under the label */}
      <span
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          background: "linear-gradient(180deg, rgba(0,0,0,0) 48%, rgba(0,0,0,.42) 100%)",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "absolute", left: 18, right: 18, bottom: 16 }}>
        <div
          style={{
            fontSize: 11,
            letterSpacing: ".12em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,.72)",
            marginBottom: 4,
          }}
        >
          {slide.kicker}
        </div>
        <div style={{ fontSize: 19, fontWeight: 600, color: "#fff", lineHeight: 1.1 }}>{slide.title}</div>
      </div>
      {/* darken the out-of-focus cards so the centre reads as "forward" */}
      <span
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          background: "#0b0d10",
          opacity: dim,
          pointerEvents: "none",
          transition: "opacity .5s cubic-bezier(0.33,0.55,0.2,1)",
        }}
      />
    </div>
  );
}

export default function CarouselClone() {
  const [active, setActive] = useState(0);
  const N = SLIDES.length;
  const containerRef = useRef<HTMLDivElement>(null);

  const go = useCallback((dir: number) => setActive((a) => (a + dir + N) % N), [N]);

  const onDragEnd = (_e: unknown, info: PanInfo) => {
    const { offset, velocity } = info;
    if (offset.x < -58 || velocity.x < -420) go(1);
    else if (offset.x > 58 || velocity.x > 420) go(-1);
  };

  // signed, wrapped distance to the active slide
  const distOf = (i: number) => {
    let d = i - active;
    if (d > N / 2) d -= N;
    if (d < -N / 2) d += N;
    return d;
  };

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="group"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      style={{
        width: 460,
        maxWidth: "100%",
        padding: "28px 0 8px",
        background: "var(--ca-surface, var(--paper, #ffffff))",
        fontFamily: "var(--ca-font, inherit)",
        outline: "none",
        touchAction: "pan-y",
      }}
    >
      {/* stage */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.16}
        onDragEnd={onDragEnd}
        style={{
          position: "relative",
          height: CARD_H + 46,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "grab",
        }}
        whileTap={{ cursor: "grabbing" }}
      >
        {SLIDES.map((slide, i) => {
          const d = distOf(i);
          const p = place(d);
          const visible = Math.abs(d) <= 2;
          const idleDur = 4.6 + ((i * 1.3) % 2.8); // varied, like the demo's float
          return (
            <motion.div
              key={i}
              aria-hidden={d !== 0}
              onClick={() => {
                if (d !== 0) setActive(i);
              }}
              initial={false}
              animate={{
                x: p.x,
                y: p.y,
                scale: p.scale,
                rotate: p.rotate,
                opacity: p.opacity,
                filter: `blur(${p.blur}px)`,
              }}
              transition={{ duration: 0.62, ease: DECEL }}
              style={{
                position: "absolute",
                zIndex: p.z,
                pointerEvents: visible ? "auto" : "none",
                cursor: d === 0 ? "grab" : "pointer",
                transformOrigin: "center bottom",
              }}
            >
              {/* inner element carries the idle float, so it never fights the layout transform */}
              <motion.div
                animate={{ y: [0, -4, 0], rotate: [0, d < 0 ? -0.5 : 0.5, 0] }}
                transition={{ duration: idleDur, ease: "easeInOut", repeat: Infinity }}
              >
                <Card slide={slide} dim={Math.min(Math.abs(d) * 0.16, 0.4)} />
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* dots */}
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 22 }}>
        {SLIDES.map((_, i) => {
          const on = i === active;
          return (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={on}
              onClick={() => setActive(i)}
              style={{
                width: on ? 22 : 7,
                height: 7,
                padding: 0,
                border: 0,
                borderRadius: 999,
                cursor: "pointer",
                background: on ? "var(--ca-dot, var(--ink, #16171a))" : "var(--ca-dot-muted, #cccfd5)",
                transition: "width .4s cubic-bezier(0.33,0.55,0.2,1), background .25s linear",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
