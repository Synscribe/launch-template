"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Faithful clone of Bencho's "Now playing" block (slug `sound`) — a white,
 * horizontal player card: a rounded-square album art (a token gradient here,
 * not an external image), a track title over a muted artist line, and a
 * prev / play / next control cluster, with a thin progress bar beneath.
 * Rebuilt from the live demo (card 300×, art 48 @ r11, title 15/500,
 * artist 13/400, play 36 black circle, prev/next 28 ghost icons).
 *
 * Audio is SIMULATED — nothing plays. Play/pause toggles motion only:
 * while playing the progress advances and the art gradient drifts; pausing
 * freezes both. The progress bar is scrubbable — click or drag to seek.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --np-surface     card fill          (default: brand --paper, else #fff)
 *   --np-radius      card radius        (default 22px)
 *   --np-ink         title + icons + play fill (default: brand --ink, #16171a)
 *   --np-muted       artist line        (default #6f6e68)
 *   --np-art-radius  album art radius   (default 11px)
 *   --np-art-a/b/c   art gradient stops (warm / green / blue defaults)
 *   --np-track       progress track     (default #e9e9e7)
 *   --np-fill        progress fill      (default: brand --ink)
 *   --np-play-ink    icon on play disc  (default #ffffff)
 *   --np-font        font family        (default: inherits page)
 */

const DECEL = [0.33, 0.55, 0.2, 1] as const;
const INK = "var(--np-ink, var(--ink, #16171a))";
const DURATION = 214; // simulated track length in seconds

function AlbumArt({ playing }: { playing: boolean }) {
  return (
    <span
      style={{
        position: "relative",
        width: 48,
        height: 48,
        flex: "none",
        borderRadius: "var(--np-art-radius, 11px)",
        overflow: "hidden",
        background: "var(--np-art-a, #f4702e)",
      }}
    >
      {/* living gradient — a slightly oversized layer that drifts while playing */}
      <motion.span
        aria-hidden
        style={{
          position: "absolute",
          top: "-30%",
          left: "-30%",
          width: "160%",
          height: "160%",
          background:
            "radial-gradient(60% 60% at 25% 20%, var(--np-art-a, #f4702e) 0%, transparent 60%)," +
            "radial-gradient(55% 55% at 70% 45%, var(--np-art-b, #2fb67c) 0%, transparent 62%)," +
            "radial-gradient(70% 70% at 55% 95%, var(--np-art-c, #2f6bff) 0%, transparent 60%)," +
            "linear-gradient(135deg, var(--np-art-a, #f4702e), var(--np-art-c, #2f6bff))",
        }}
        animate={playing ? { rotate: 360, scale: [1, 1.08, 1] } : {}}
        transition={{
          rotate: { duration: 18, ease: "linear", repeat: Infinity },
          scale: { duration: 6, ease: "easeInOut", repeat: Infinity },
        }}
      />
      {/* soft inner edge to seat the art */}
      <span
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          boxShadow: "inset 0 0 0 1px rgba(16,17,20,.06)",
        }}
      />
    </span>
  );
}

const ghostBtn: React.CSSProperties = {
  width: 28,
  height: 28,
  display: "grid",
  placeItems: "center",
  background: "transparent",
  border: 0,
  padding: 0,
  cursor: "pointer",
  color: INK,
  borderRadius: 999,
};

export default function NowPlayingClone() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0.14); // 0..1
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const raf = useRef<number>(0);
  const last = useRef<number>(0);

  // advance progress while playing (and not being scrubbed)
  useEffect(() => {
    if (!playing || dragging) return;
    last.current = 0;
    const tick = (t: number) => {
      if (!last.current) last.current = t;
      const dt = (t - last.current) / 1000;
      last.current = t;
      setProgress((p) => {
        const next = p + dt / DURATION;
        if (next >= 1) {
          setPlaying(false);
          return 1;
        }
        return next;
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [playing, dragging]);

  const seekFromEvent = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    setProgress(ratio);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    seekFromEvent(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging) seekFromEvent(e.clientX);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  return (
    <div
      style={{
        width: 300,
        boxSizing: "border-box",
        borderRadius: "var(--np-radius, 22px)",
        background: "var(--np-surface, var(--paper, #ffffff))",
        padding: "14px 16px 15px",
        boxShadow:
          "0 20px 44px -28px rgba(16,17,20,.20), 0 2px 8px -5px rgba(16,17,20,.08)",
        fontFamily: "var(--np-font, inherit)",
        userSelect: "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <AlbumArt playing={playing} />

        <div style={{ minWidth: 0, flex: 1 }}>
          <div
            style={{
              fontSize: 15,
              fontWeight: 500,
              color: INK,
              lineHeight: 1.25,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            Cabra Field
          </div>
          <div
            style={{
              fontSize: 13,
              fontWeight: 400,
              color: "var(--np-muted, #6f6e68)",
              lineHeight: 1.3,
            }}
          >
            Side B
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 2, flex: "none" }}>
          <motion.button
            aria-label="Previous"
            onClick={() => setProgress(0)}
            style={ghostBtn}
            whileTap={{ scale: 0.86 }}
            transition={{ duration: 0.18, ease: DECEL }}
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <rect x="3" y="3" width="1.8" height="10" rx="0.9" />
              <path d="M13 3.6a.7.7 0 0 0-1.08-.59L6 7a.7.7 0 0 0 0 1.18l5.92 3.99A.7.7 0 0 0 13 11.6V3.6Z" />
            </svg>
          </motion.button>

          <motion.button
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => setPlaying((p) => !p)}
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              border: 0,
              padding: 0,
              cursor: "pointer",
              background: INK,
              color: "var(--np-play-ink, #ffffff)",
              display: "grid",
              placeItems: "center",
            }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.18, ease: DECEL }}
          >
            {playing ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden>
                <rect x="2.6" y="2" width="3.1" height="10" rx="1.2" />
                <rect x="8.3" y="2" width="3.1" height="10" rx="1.2" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden>
                <path d="M4 2.6a.8.8 0 0 1 1.23-.68l6.1 3.9a.8.8 0 0 1 0 1.35l-6.1 3.91A.8.8 0 0 1 4 10.4V2.6Z" />
              </svg>
            )}
          </motion.button>

          <motion.button
            aria-label="Next"
            onClick={() => setProgress((p) => Math.min(1, p + 0.1))}
            style={ghostBtn}
            whileTap={{ scale: 0.86 }}
            transition={{ duration: 0.18, ease: DECEL }}
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M3 3.6a.7.7 0 0 1 1.08-.59L10 7a.7.7 0 0 1 0 1.18l-5.92 3.99A.7.7 0 0 1 3 11.6V3.6Z" />
              <rect x="11.2" y="3" width="1.8" height="10" rx="0.9" />
            </svg>
          </motion.button>
        </div>
      </div>

      {/* scrubbable progress */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        style={{
          position: "relative",
          marginTop: 13,
          height: 14,
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          touchAction: "none",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 3,
            borderRadius: 999,
            background: "var(--np-track, #e9e9e7)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: `${progress * 100}%`,
              borderRadius: 999,
              background: "var(--np-fill, var(--ink, #16171a))",
            }}
          />
          <motion.div
            aria-hidden
            animate={{ scale: dragging ? 1 : 0 }}
            transition={{ duration: 0.16, ease: DECEL }}
            style={{
              position: "absolute",
              top: "50%",
              left: `${progress * 100}%`,
              width: 11,
              height: 11,
              marginTop: -5.5,
              marginLeft: -5.5,
              borderRadius: 999,
              background: "var(--np-fill, var(--ink, #16171a))",
              boxShadow: "0 1px 4px rgba(16,17,20,.3)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
