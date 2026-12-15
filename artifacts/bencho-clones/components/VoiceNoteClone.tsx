"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Faithful clone of Bencho's "Voice note" — a white rounded pill that walks
 * through three states, like iMessage / WhatsApp voice memos:
 *   1. idle      → mic icon + "Hold to record"
 *   2. recording → pulsing red dot + running mm:ss timer + a live waveform that
 *                  streams in from the right, with "‹ Slide to cancel" beneath
 *   3. recorded  → a dark round play/pause button + a static waveform + the
 *                  clip duration + an × to discard; pressing play sweeps a
 *                  progress front across the waveform, lighting bars as it goes.
 * Rebuilt from the live demo (press-and-hold, or a quick click, to record).
 * Audio is SIMULATED — no microphone is touched; the waveform is synthesised.
 *
 * ── Token contract ───────────────────────────────────────────────────────
 *   --vn-surface  pill fill                 (default: brand --paper, else #fff)
 *   --vn-radius   pill radius               (default 999px — full)
 *   --vn-ink      timer / lit bars / play   (default: brand --ink, else #16171a)
 *   --vn-muted    unplayed bars, hints, ×   (default #b9bdc4)
 *   --vn-rec      the recording dot         (default #ef5350)
 *   --vn-on-ink   glyph on the dark button  (default #ffffff)
 *   --vn-font     font family               (default: inherits page)
 */

const DECEL = [0.33, 0.55, 0.2, 1] as const;

const MAX_BARS = 38; // visible waveform capacity
const BAR_W = 3;
const BAR_GAP = 2;
const WAVE_H = 30; // waveform band height
const MIN_H = 3;
const MAX_H = 28;

type Mode = "idle" | "recording" | "recorded";
type Bar = { id: number; h: number };

const fmt = (s: number) => {
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${r.toString().padStart(2, "0")}`;
};

/** one random bar height, biased toward the middle so the band reads as speech */
const sample = () => {
  const a = Math.random();
  const b = Math.random();
  const h = MIN_H + Math.abs(a - b) * (MAX_H - MIN_H) * 2;
  return Math.min(MAX_H, Math.max(MIN_H, h));
};

export default function VoiceNoteClone() {
  const [mode, setMode] = useState<Mode>("idle");
  const [bars, setBars] = useState<Bar[]>([]);
  const [elapsed, setElapsed] = useState(0); // seconds, during recording
  const [duration, setDuration] = useState(0); // frozen clip length
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 0..1 playback head

  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const growRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const modeRef = useRef<Mode>(mode);
  modeRef.current = mode;
  const pressStartRef = useRef(0);
  const barId = useRef(0);
  const mkBar = (): Bar => ({ id: barId.current++, h: sample() });

  const clearRec = () => {
    if (tickRef.current) clearInterval(tickRef.current);
    if (growRef.current) clearInterval(growRef.current);
    tickRef.current = null;
    growRef.current = null;
  };

  const startRec = useCallback(() => {
    if (modeRef.current === "recording") return;
    clearRec();
    startRef.current = Date.now();
    setMode("recording");
    setBars([mkBar(), mkBar(), mkBar()]);
    setElapsed(0);
    setProgress(0);
    setPlaying(false);
    tickRef.current = setInterval(() => {
      setElapsed((Date.now() - startRef.current) / 1000);
    }, 100);
    // stream a new bar in from the right; scroll once we're at capacity
    growRef.current = setInterval(() => {
      setBars((b) => {
        const next = [...b, mkBar()];
        return next.length > MAX_BARS ? next.slice(next.length - MAX_BARS) : next;
      });
    }, 130);
  }, []);

  const stopRec = useCallback(() => {
    if (modeRef.current !== "recording") return;
    clearRec();
    const secs = Math.max(1, Math.round((Date.now() - startRef.current) / 1000) || 1);
    setDuration(secs);
    setBars((b) => {
      // a flick/tap still yields a believable clip
      const padded = [...b];
      while (padded.length < 10) padded.push(mkBar());
      return padded;
    });
    setMode("recorded");
  }, []);

  const onDown = useCallback(() => {
    if (modeRef.current === "recording") {
      stopRec(); // tap the recording pill to stop
      return;
    }
    pressStartRef.current = Date.now();
    startRec();
  }, [startRec, stopRec]);

  const cancel = useCallback(() => {
    clearRec();
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setMode("idle");
    setBars([]);
    setElapsed(0);
    setDuration(0);
    setProgress(0);
    setPlaying(false);
  }, []);

  // A genuine hold then release stops; a quick tap starts and stays recording
  // (tap the pill again to stop), so a click never yields an accidental 1s clip.
  useEffect(() => {
    const up = () => {
      if (modeRef.current === "recording" && Date.now() - pressStartRef.current > 300) {
        stopRec();
      }
    };
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [stopRec]);

  // playback head sweep
  useEffect(() => {
    if (!playing) return;
    const span = Math.max(1, duration) * 1000;
    const from = progress >= 1 ? 0 : progress;
    const t0 = Date.now() - from * span;
    const loop = () => {
      const p = (Date.now() - t0) / span;
      if (p >= 1) {
        setProgress(1);
        setPlaying(false);
        setTimeout(() => setProgress(0), 200);
        return;
      }
      setProgress(p);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // progress intentionally omitted: we snapshot it at play start
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, duration]);

  useEffect(() => () => clearRec(), []);

  const pill: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 12,
    height: 52,
    padding: "0 18px",
    borderRadius: "var(--vn-radius, 999px)",
    background: "var(--vn-surface, var(--paper, #ffffff))",
    boxShadow:
      "0 12px 30px -16px rgba(16,17,20,.24), 0 2px 6px -4px rgba(16,17,20,.12)",
    fontFamily: "var(--vn-font, inherit)",
    color: "var(--vn-ink, var(--ink, #16171a))",
    userSelect: "none",
    WebkitUserSelect: "none",
    cursor: mode === "idle" ? "pointer" : "default",
    touchAction: "none",
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        fontFamily: "var(--vn-font, inherit)",
      }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {mode === "idle" && (
          <motion.div
            key="idle"
            role="button"
            tabIndex={0}
            aria-label="Hold to record a voice note"
            onPointerDown={onDown}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onDown();
              }
            }}
            style={pill}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22, ease: DECEL }}
            whileTap={{ scale: 0.97 }}
          >
            <MicIcon />
            <span style={{ fontSize: 15, fontWeight: 500 }}>Hold to record</span>
          </motion.div>
        )}

        {mode === "recording" && (
          <motion.div
            key="recording"
            onPointerDown={onDown}
            style={{ ...pill, cursor: "pointer" }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22, ease: DECEL }}
          >
            <motion.span
              aria-hidden
              style={{
                width: 9,
                height: 9,
                borderRadius: 999,
                background: "var(--vn-rec, #ef5350)",
                flex: "none",
              }}
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
            />
            <span
              style={{
                fontSize: 14,
                fontVariantNumeric: "tabular-nums",
                minWidth: 30,
              }}
            >
              {fmt(elapsed)}
            </span>
            <Waveform bars={bars} lit={1} live />
          </motion.div>
        )}

        {mode === "recorded" && (
          <motion.div
            key="recorded"
            style={pill}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22, ease: DECEL }}
          >
            <motion.button
              aria-label={playing ? "Pause" : "Play"}
              onClick={() => setPlaying((p) => !p)}
              whileTap={{ scale: 0.92 }}
              style={{
                width: 32,
                height: 32,
                borderRadius: 999,
                border: 0,
                flex: "none",
                background: "var(--vn-ink, var(--ink, #16171a))",
                color: "var(--vn-on-ink, #ffffff)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                padding: 0,
              }}
            >
              {playing ? <PauseIcon /> : <PlayIcon />}
            </motion.button>
            <Waveform bars={bars} lit={progress} />
            <span
              style={{
                fontSize: 14,
                fontVariantNumeric: "tabular-nums",
                color: "var(--vn-muted, #b9bdc4)",
                minWidth: 30,
              }}
            >
              {fmt(playing || progress > 0 ? progress * duration : duration)}
            </span>
            <button
              aria-label="Discard voice note"
              onClick={cancel}
              style={{
                width: 20,
                height: 20,
                flex: "none",
                border: 0,
                background: "transparent",
                color: "var(--vn-muted, #b9bdc4)",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 0,
              }}
            >
              <CloseIcon />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* the "‹ Slide to cancel" hint sits under the pill while recording */}
      <div style={{ height: 16, display: "flex", alignItems: "center" }}>
        <AnimatePresence>
          {mode === "recording" && (
            <motion.span
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: DECEL }}
              style={{
                fontSize: 13,
                color: "var(--vn-muted, #b9bdc4)",
              }}
            >
              <motion.span
                style={{ display: "inline-block", marginRight: 4 }}
                animate={{ x: [0, -3, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              >
                ‹
              </motion.span>
              Slide to cancel
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** the bar band. `lit` (0..1) is how far the play head / live front has reached;
 *  bars behind it are ink, ahead of it are muted. */
function Waveform({
  bars,
  lit,
  live = false,
}: {
  bars: Bar[];
  lit: number;
  live?: boolean;
}) {
  const front = Math.round(lit * bars.length);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: BAR_GAP,
        height: WAVE_H,
        width: MAX_BARS * (BAR_W + BAR_GAP) - BAR_GAP,
        justifyContent: live ? "flex-end" : "flex-start",
        overflow: "hidden",
      }}
    >
      {bars.map((bar, i) => {
        const on = live || i < front;
        return (
          <motion.span
            key={bar.id}
            initial={live ? { height: MIN_H, opacity: 0 } : false}
            animate={{
              height: bar.h,
              opacity: 1,
              backgroundColor: on
                ? "var(--vn-ink, var(--ink, #16171a))"
                : "var(--vn-muted, #b9bdc4)",
            }}
            transition={{ duration: live ? 0.18 : 0.25, ease: DECEL }}
            style={{
              width: BAR_W,
              borderRadius: 2,
              flex: "none",
              display: "block",
            }}
          />
        );
      })}
    </div>
  );
}

function MicIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="9" y="2.5" width="6" height="12" rx="3" fill="currentColor" />
      <path
        d="M5.5 11.5a6.5 6.5 0 0 0 13 0"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M12 18v3M8.5 21.5h7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M4.5 3.3 12.5 8l-8 4.7V3.3Z" fill="currentColor" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden>
      <rect x="4" y="3" width="3" height="10" rx="1" fill="currentColor" />
      <rect x="9" y="3" width="3" height="10" rx="1" fill="currentColor" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M4 4l8 8M12 4l-8 8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
