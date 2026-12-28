"use client";

import { useId, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Faithful clone of Bencho's "Glass bubble" — a draggable frosted-glass orb that
 * floats over a field of vivid radial-gradient blobs and genuinely *refracts* them.
 * Rebuilt from the live demo (the `orbc` block: a wave of colour orbs under a lens
 * span whose backdrop is an SVG displacement filter, `backdrop: url(#lens)`).
 * The orb colours below are lifted verbatim from the demo's `orbc-face` gradients.
 *
 * Real glass = a backdrop blur + an feDisplacementMap lens (bulge warp), a bright
 * top-left rim highlight, an inner specular, and a soft contact shadow. The bubble
 * is draggable inside the bounded stage; a fling carries momentum (inertia), the
 * bubble bounces off the stage edges with slight overshoot and springs to rest.
 *
 * ── Token contract ───────────────────────────────────────────────────────────
 *   --gb-stage         stage fill            (default rgba(22,23,26,.05))
 *   --gb-stage-radius  stage corner radius   (default 28px)
 *   --gb-stage-w       stage width           (default 360px)
 *   --gb-stage-h       stage height          (default 300px)
 *   --gb-size          bubble diameter       (default 128px)
 *   --gb-fill          glass fill (alpha)    (default rgba(255,255,255,.12))
 *   --gb-rim           bright rim highlight  (default rgba(255,255,255,.72))
 *   --gb-blur          backdrop blur radius  (default 2.5px)
 *   --gb-shadow        bubble contact shadow (default rgba(14,15,18,.42))
 *   --gb-ink           hint/label ink        (default: brand --ink)
 *   --gb-font          font family           (default: inherits page)
 *
 * Refraction strength is an SVG attribute (can't be a CSS var), so it's the REFRACT
 * constant below; the measured Bencho goo/displacement feel sits around 40.
 */

// Bencho's measured decel ease (shared across the clone library).
const DECEL = [0.33, 0.55, 0.2, 1] as const;
// feDisplacementMap scale — the lens "bulge". Higher = more warp at the rim.
const REFRACT = 42;

// Verbatim radial-gradient faces from the demo's `orbc-face` elements, scattered
// to fill the stage edge-to-edge so the glass always has colour to bend.
type Orb = { x: string; y: string; d: number; g: [string, string, string, string] };
const ORBS: Orb[] = [
  { x: "-6%", y: "8%", d: 150, g: ["#f03c97", "#f4518f", "#f97c7c", "#fdb06b"] },
  { x: "58%", y: "-10%", d: 170, g: ["#8b3cf0", "#a24fe6", "#d071c8", "#f6a0b8"] },
  { x: "30%", y: "34%", d: 128, g: ["#3c5df0", "#4f7cf0", "#5fb0f2", "#7fe0f0"] },
  { x: "74%", y: "40%", d: 150, g: ["#12b5a0", "#2fc39a", "#7bd88a", "#c8ec7a"] },
  { x: "2%", y: "52%", d: 134, g: ["#4a3cf0", "#6a4fe8", "#a874d8", "#f0a2c8"] },
  { x: "44%", y: "68%", d: 120, g: ["#ff4f6e", "#ff6a78", "#ff9a8a", "#ffcf9e"] },
  { x: "82%", y: "78%", d: 128, g: ["#b03cf0", "#9c55ee", "#7d86f0", "#6fb6f6"] },
  { x: "14%", y: "86%", d: 118, g: ["#e8417a", "#ec5c94", "#e690c9", "#d9b8f2"] },
  { x: "-4%", y: "-8%", d: 96, g: ["#10b981", "#26c39a", "#5fd6c6", "#9eeaf0"] },
  { x: "90%", y: "14%", d: 104, g: ["#2f9bf0", "#4cb0ee", "#7fd0d8", "#b4f0c8"] },
];

function orbFill(g: Orb["g"]) {
  return `radial-gradient(circle at 50% 46%, ${g[0]} 0%, ${g[1]} 34%, ${g[2]} 68%, ${g[3]} 100%)`;
}

export default function GlassBubbleClone() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [lifted, setLifted] = useState(false);
  const [hinted, setHinted] = useState(false);
  const raw = useId();
  const lensId = `gb-lens-${raw.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div
      style={{
        position: "relative",
        width: "var(--gb-stage-w, 360px)",
        height: "var(--gb-stage-h, 300px)",
        fontFamily: "var(--gb-font, inherit)",
      }}
    >
      {/* Displacement lens: a bulge map (R = horizontal, G = vertical gradient)
          fed into feDisplacementMap so the backdrop warps like a convex lens. */}
      <svg
        aria-hidden
        width="0"
        height="0"
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <defs>
          <filter id={lensId} x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
            <feImage
              href={lensMap()}
              result="map"
              x="0"
              y="0"
              width="100%"
              height="100%"
              preserveAspectRatio="none"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={REFRACT}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* The bounded stage — rounded tile, clips the orb field and the bubble. */}
      <div
        ref={stageRef}
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          borderRadius: "var(--gb-stage-radius, 28px)",
          background: "var(--gb-stage, rgba(22,23,26,.05))",
          boxShadow: "inset 0 0 0 1px rgba(16,17,20,.04)",
          touchAction: "none",
        }}
      >
        {/* The colour field the glass refracts. */}
        {ORBS.map((o, i) => (
          <div
            key={i}
            aria-hidden
            style={{
              position: "absolute",
              left: o.x,
              top: o.y,
              width: o.d,
              height: o.d,
              borderRadius: "50%",
              background: orbFill(o.g),
              filter: "blur(0.4px)",
            }}
          />
        ))}

        {/* Soft hint, fades the moment you grab the bubble. */}
        <motion.span
          initial={false}
          animate={{ opacity: hinted ? 0 : 0.5 }}
          transition={{ duration: 0.3, ease: DECEL }}
          style={{
            position: "absolute",
            left: "50%",
            bottom: 14,
            transform: "translateX(-50%)",
            fontSize: 12,
            letterSpacing: 0.2,
            color: "var(--gb-ink, var(--ink, #16171a))",
            background: "rgba(255,255,255,.55)",
            backdropFilter: "blur(4px)",
            padding: "3px 10px",
            borderRadius: 999,
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          drag the bubble
        </motion.span>

        {/* The glass bubble. */}
        <motion.div
          drag
          dragConstraints={stageRef}
          dragElastic={0.14}
          dragTransition={{
            power: 0.5,
            timeConstant: 210,
            bounceStiffness: 280,
            bounceDamping: 17,
          }}
          onDragStart={() => {
            setLifted(true);
            setHinted(true);
          }}
          onDragEnd={() => setLifted(false)}
          whileHover={{ scale: 1.03 }}
          animate={{ scale: lifted ? 1.08 : 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          style={{
            position: "absolute",
            left: "calc(50% - var(--gb-size, 128px) / 2)",
            top: "calc(50% - var(--gb-size, 128px) / 2)",
            width: "var(--gb-size, 128px)",
            height: "var(--gb-size, 128px)",
            borderRadius: "50%",
            cursor: lifted ? "grabbing" : "grab",
            boxShadow:
              "0 18px 40px -12px var(--gb-shadow, rgba(14,15,18,.42)), 0 6px 14px -6px var(--gb-shadow, rgba(14,15,18,.42))",
            WebkitTapHighlightColor: "transparent",
          }}
        >
          {/* Refracting + blurring backdrop layer. */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              backdropFilter: `blur(var(--gb-blur, 2.5px)) url(#${lensId})`,
              WebkitBackdropFilter: `blur(var(--gb-blur, 2.5px))`,
              background: "var(--gb-fill, rgba(255,255,255,.12))",
              // bright rim (top-left) + depth shade (bottom-right) + hairline ring
              boxShadow:
                "inset 2px 2px 4px var(--gb-rim, rgba(255,255,255,.72)), inset -3px -4px 8px rgba(255,255,255,.14), inset 0 0 0 1px rgba(255,255,255,.28), inset -1px -1px 2px rgba(16,17,20,.10)",
            }}
          />
          {/* Broad top sheen. */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              background:
                "radial-gradient(60% 50% at 34% 24%, rgba(255,255,255,.55) 0%, rgba(255,255,255,0) 60%)",
              pointerEvents: "none",
            }}
          />
          {/* Tight specular glint. */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              left: "22%",
              top: "18%",
              width: "26%",
              height: "20%",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(255,255,255,.95) 0%, rgba(255,255,255,0) 70%)",
              filter: "blur(1px)",
              pointerEvents: "none",
            }}
          />
          {/* Lower-edge caustic — light that gathers through the glass. */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              left: "30%",
              bottom: "12%",
              width: "40%",
              height: "16%",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(255,255,255,.4) 0%, rgba(255,255,255,0) 72%)",
              pointerEvents: "none",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

// Lens displacement map, inline as a data URI: red runs 0→1 left→right (x shift),
// green runs 0→1 top→bottom (y shift). Centre sits at (.5,.5) = no displacement,
// so the warp grows toward the rim — a convex-lens bulge.
function lensMap() {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'>
<defs>
<linearGradient id='r' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='rgb(0,128,128)'/><stop offset='1' stop-color='rgb(255,128,128)'/></linearGradient>
<linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='rgb(0,0,0)'/><stop offset='1' stop-color='rgb(0,255,0)'/></linearGradient>
</defs>
<rect width='100' height='100' fill='rgb(128,128,128)'/>
<rect width='100' height='100' fill='url(#r)'/>
<rect width='100' height='100' fill='url(#g)' style='mix-blend-mode:screen'/>
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
