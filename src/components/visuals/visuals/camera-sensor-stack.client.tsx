"use client";

import { useId } from "react";
import { motion } from "framer-motion";

import {
  BRAND,
  EASE,
  FAINT,
  INK,
  INSET,
  LiveBadge,
  MUTED,
  Plate,
  PlateHead,
  TONES,
  VisualFrame,
  useLoop,
} from "./_kit";

/* Drawing roles, matching the home page illustration: machine yellow, kit in signal. */
const PAPER = BRAND.surface;
const SHADE = "color-mix(in srgb, var(--ink) 9%, var(--paper))";
const DEEP = "color-mix(in srgb, var(--ink) 22%, var(--paper))";
const KIT = TONES.human.solid;
const KIT_SOFT = TONES.human.tint;

/** The kit's expo-out curve, for the CSS transitions framer cannot run on var() colours. */
const EASE_CSS = `cubic-bezier(${EASE.join(", ")})`;

const TILE = { width: 97, height: 80, view: 58 };

type Scene = "bucket" | "left" | "right" | "rear";

/**
 * Camera positions on the top-down machine are illustrative: `direction` is degrees
 * clockwise from straight ahead, and `badge` is where the matching number sits.
 */
const CAMERAS: {
  label: string;
  scene: Scene;
  x: number;
  y: number;
  direction: number;
  spread: number;
  reach: number;
  badge: { x: number; y: number };
  tile: { x: number; y: number };
}[] = [
  {
    label: "Bucket",
    scene: "bucket",
    x: 65,
    y: 92,
    direction: 0,
    spread: 25,
    reach: 72,
    badge: { x: 44, y: 38 },
    tile: { x: 167, y: 17 },
  },
  {
    label: "Left side",
    scene: "left",
    x: 53,
    y: 120,
    direction: 270,
    spread: 30,
    reach: 47,
    badge: { x: 17, y: 120 },
    tile: { x: 270, y: 17 },
  },
  {
    label: "Right side",
    scene: "right",
    x: 99,
    y: 120,
    direction: 90,
    spread: 30,
    reach: 47,
    badge: { x: 135, y: 120 },
    tile: { x: 167, y: 103 },
  },
  {
    label: "Behind",
    scene: "rear",
    x: 76,
    y: 148,
    direction: 180,
    spread: 32,
    reach: 44,
    badge: { x: 76, y: 183 },
    tile: { x: 270, y: 103 },
  },
];

const round = (value: number) => Math.round(value * 100) / 100;

function cone({ x, y, direction, spread, reach }: (typeof CAMERAS)[number]) {
  const point = (degrees: number) => {
    const radians = ((degrees - 90) * Math.PI) / 180;
    return `${round(x + reach * Math.cos(radians))} ${round(y + reach * Math.sin(radians))}`;
  };
  return `M ${x} ${y} L ${point(direction - spread)} A ${reach} ${reach} 0 0 1 ${point(direction + spread)} Z`;
}

/** A numbered marker that ties a camera on the machine to its tile on the screen. */
function Badge({
  x,
  y,
  number,
  on,
}: {
  x: number;
  y: number;
  number: number;
  on: boolean;
}) {
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r="7.5"
        strokeWidth="1.5"
        style={{
          fill: on ? KIT : PAPER,
          stroke: on ? INK : FAINT,
          transition: "fill 0.35s ease, stroke 0.35s ease",
        }}
      />
      <text
        fontSize="9.5"
        fontWeight="800"
        style={{ fill: on ? "#fff" : MUTED, transition: "fill 0.35s ease" }}
        textAnchor="middle"
        x={x}
        y={y + 3.4}
      >
        {number}
      </text>
    </g>
  );
}

/** What each camera shows, drawn in a 97 × 58 frame. */
function SceneArt({ scene }: { scene: Scene }) {
  const outline = {
    stroke: INK,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.5,
  };

  if (scene === "bucket") {
    return (
      <g>
        <rect fill={SHADE} height="34" width="97" y="24" />
        <path d="M 0 24 H 97" stroke={INK} strokeOpacity="0.35" />
        <path d="M 24 46 Q 46 36 72 45 L 78 58 H 18 Z" fill={DEEP} />
        <path d="M 72 -2 L 86 -2 L 62 30 L 52 25 Z" fill={INSET} {...outline} />
        <path
          d="M 45 22 L 64 31 L 59 47 Q 46 51 37 40 Q 44 33 45 22 Z"
          fill={DEEP}
          {...outline}
        />
      </g>
    );
  }

  if (scene === "rear") {
    return (
      <g>
        <rect fill={SHADE} height="38" width="97" y="20" />
        <path d="M 0 20 H 97" stroke={INK} strokeOpacity="0.35" />
        <path
          d="M 60 20 L 73 8 L 88 20 Z"
          fill={DEEP}
          stroke={INK}
          strokeLinejoin="round"
          strokeOpacity="0.5"
        />
        <path
          d="M 24 46 L 42 20 M 73 46 L 55 20"
          stroke={INK}
          strokeLinecap="round"
          strokeOpacity="0.4"
          strokeWidth="1.25"
        />
        <path
          d="M -2 60 L -2 49 Q 48 35 99 49 L 99 60 Z"
          fill={INSET}
          {...outline}
        />
      </g>
    );
  }

  return (
    <g
      transform={scene === "right" ? "translate(97 0) scale(-1 1)" : undefined}
    >
      <rect fill={SHADE} height="40" width="97" y="18" />
      <path d="M 0 18 H 97" stroke={INK} strokeOpacity="0.35" />
      {scene === "left" ? (
        <path
          d="M 22 42 V 26 M 22 26 L 32 29 L 22 33"
          fill={KIT_SOFT}
          stroke={INK}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.25"
        />
      ) : (
        <path
          d="M 14 46 Q 18 36 28 37 Q 36 38 38 46 Z"
          fill={DEEP}
          stroke={INK}
          strokeLinejoin="round"
          strokeOpacity="0.5"
        />
      )}
      <path d="M 99 -2 L 80 4 L 73 21 L 99 14 Z" fill={INSET} {...outline} />
      <path d="M 99 14 L 73 21 L 58 60 L 99 60 Z" fill={DEEP} {...outline} />
      <path
        d="M 70 30 L 99 24 M 66 40 L 99 35 M 62 50 L 99 46"
        stroke={INK}
        strokeOpacity="0.5"
        strokeWidth="1.25"
      />
    </g>
  );
}

/**
 * Cameras switch on one at a time around a top-down excavator, and the matching
 * tile on the operator's screen tunes in.
 */
export default function CameraSensorStackVisual() {
  const { ref, phase, running } = useLoop(CAMERAS.length + 3, 1200);
  const lit = Math.min(phase, CAMERAS.length);
  const clip = useId();

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={
            <LiveBadge
              pulse={lit > 0}
              tone={lit > 0 ? "human" : "neutral"}
            >{`${lit} OF ${CAMERAS.length} LIVE`}</LiveBadge>
          }
          title="What the operator sees"
        />

        <svg aria-hidden="true" className="block w-full" viewBox="0 0 380 196">
          <defs>
            <clipPath id={`${clip}-tile`}>
              <rect height={TILE.height} rx="7" width={TILE.width} />
            </clipPath>
          </defs>

          {/* View cones sit behind the machine and open away from it. */}
          {CAMERAS.map((camera, index) => (
            <path
              d={cone(camera)}
              fill={KIT_SOFT}
              key={camera.label}
              stroke={KIT}
              strokeLinejoin="round"
              strokeOpacity="0.55"
              strokeWidth="1.25"
              style={{
                opacity: index < lit ? 1 : 0,
                transform: `scale(${index < lit ? 1 : 0.3})`,
                transformBox: "view-box",
                transformOrigin: `${camera.x}px ${camera.y}px`,
                transition: `opacity 0.45s ease, transform 0.6s ${EASE_CSS}`,
              }}
            />
          ))}

          {/* Top-down excavator, facing up: tracks, house, cab, boom and bucket. */}
          {[41, 97].map((x) => (
            <g key={x}>
              <rect
                fill={SHADE}
                height="78"
                rx="5"
                stroke={INK}
                strokeWidth="2"
                width="14"
                x={x}
                y="80"
              />
              <path
                d={[90, 99, 108, 117, 126, 135, 144]
                  .map((y) => `M ${x + 2} ${y} H ${x + 12}`)
                  .join(" ")}
                stroke={INK}
                strokeOpacity="0.4"
                strokeWidth="1.25"
              />
            </g>
          ))}
          <rect
            fill={INSET}
            height="60"
            rx="9"
            stroke={INK}
            strokeWidth="2"
            width="48"
            x="52"
            y="90"
          />
          <path
            d="M 81 128 H 94 M 81 134 H 94 M 81 140 H 94"
            stroke={INK}
            strokeLinecap="round"
            strokeOpacity="0.45"
            strokeWidth="1.25"
          />
          <rect
            fill={INSET}
            height="62"
            rx="2"
            stroke={INK}
            strokeWidth="2"
            width="11"
            x="79.5"
            y="42"
          />
          <rect
            fill={INSET}
            height="28"
            rx="2"
            stroke={INK}
            strokeWidth="2"
            width="7"
            x="81.5"
            y="18"
          />
          <path
            d="M 73 9 H 97 L 94 22 H 76 Z"
            fill={DEEP}
            stroke={INK}
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <rect
            fill={PAPER}
            height="26"
            rx="3"
            stroke={INK}
            strokeWidth="2"
            width="18"
            x="56"
            y="94"
          />

          {CAMERAS.map((camera, index) => (
            <g key={camera.label}>
              {running && lit === index + 1 ? (
                <motion.circle
                  animate={{ opacity: 0, r: 13 }}
                  cx={camera.x}
                  cy={camera.y}
                  fill="none"
                  initial={{ opacity: 0.8, r: 4 }}
                  r="4"
                  stroke={KIT}
                  strokeWidth="2"
                  transition={{ duration: 0.8, ease: EASE }}
                />
              ) : null}
              <circle
                cx={camera.x}
                cy={camera.y}
                fill={KIT}
                r="4"
                stroke={INK}
                strokeWidth="1.5"
              />
              <Badge
                number={index + 1}
                on={index < lit}
                x={camera.badge.x}
                y={camera.badge.y}
              />
            </g>
          ))}

          {/* The operator's screen: one tile per camera. */}
          <rect fill={INK} height="180" rx="13" width="214" x="160" y="10" />
          {CAMERAS.map((camera, index) => {
            const on = index < lit;
            return (
              <g
                key={camera.label}
                transform={`translate(${camera.tile.x} ${camera.tile.y})`}
              >
                <g clipPath={`url(#${clip}-tile)`}>
                  <rect fill={DEEP} height={TILE.height} width={TILE.width} />
                  <g
                    style={{
                      opacity: on ? 1 : 0,
                      transition: "opacity 0.5s ease",
                    }}
                  >
                    <rect fill={PAPER} height={TILE.view} width={TILE.width} />
                    <SceneArt scene={camera.scene} />
                    {running && on ? (
                      <motion.rect
                        animate={{ opacity: 0, y: TILE.view }}
                        fill={KIT}
                        height="3"
                        initial={{ opacity: 0.85, y: 0 }}
                        width={TILE.width}
                        y="0"
                        transition={{ duration: 0.75, ease: EASE }}
                      />
                    ) : null}
                  </g>
                  <rect
                    fill={PAPER}
                    height={TILE.height - TILE.view}
                    width={TILE.width}
                    y={TILE.view}
                  />
                  <path
                    d={`M 0 ${TILE.view} H ${TILE.width}`}
                    stroke={INK}
                    strokeWidth="1.5"
                  />
                </g>
                <Badge number={index + 1} on={on} x={13} y={69.25} />
                <text
                  fontSize="10.5"
                  fontWeight="700"
                  style={{
                    fill: on ? INK : MUTED,
                    transition: "fill 0.35s ease",
                  }}
                  x="25"
                  y="72.75"
                >
                  {camera.label}
                </text>
                <circle
                  cx="87"
                  cy="10"
                  fill={KIT}
                  r="3"
                  stroke={PAPER}
                  strokeWidth="1.5"
                  style={{
                    opacity: on ? 1 : 0,
                    transform: `scale(${on ? 1 : 0.4})`,
                    transformBox: "fill-box",
                    transformOrigin: "center",
                    transition:
                      "opacity 0.3s ease, transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  }}
                />
              </g>
            );
          })}
        </svg>

        <p className="m-0 mt-3 text-[11.5px]" style={{ color: MUTED }}>
          <span className="font-semibold" style={{ color: INK }}>
            One screen, several angles.
          </span>{" "}
          Camera positions shown are illustrative.
        </p>
      </Plate>
    </VisualFrame>
  );
}
