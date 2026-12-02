import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";
import { shareImageAlt } from "@/lib/seo";

export const alt = shareImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Archivo Black, the brand's heading face (SIL Open Font License, see
// assets/fonts/OFL.txt). Read once, because it never changes per request.
const archivoBlack = await readFile(
  join(process.cwd(), "assets/fonts/ArchivoBlack-Regular.ttf"),
);

// The image renderer cannot read CSS variables, so the brand colours from
// src/app/globals.css are repeated here. Keep them in step with the tokens.
const canvas = "#ffc61a";
const paper = "#fff6d6";
const ink = "#17140c";
const signal = "#e8430a";

/** The signal-stick mark, as drawn in public/brand/logo.svg. */
function BrandMark({ size: markSize }: { size: number }) {
  return (
    <svg height={markSize} viewBox="0 0 48 48" width={markSize}>
      <rect fill={ink} height={48} rx={13} width={48} />
      <rect fill={canvas} height={5} rx={2.5} width={22} x={9} y={35} />
      <path d="M15 35l3-5h6l3 5z" fill={canvas} />
      <path
        d="M21 31l5-14"
        stroke={canvas}
        strokeLinecap="round"
        strokeWidth={3.5}
      />
      <circle cx={27} cy={15} fill={signal} r={5} />
      <path
        d="M31.5 8.1A8 8 0 0 1 35 15M33.5 4.2A12.5 12.5 0 0 1 39.5 15"
        fill="none"
        stroke={signal}
        strokeLinecap="round"
        strokeWidth={2.5}
      />
    </svg>
  );
}

/** A black and yellow hazard stripe along the bottom edge. */
function HazardStripe() {
  const stripes = Array.from({ length: 44 }, (_, index) => {
    const x = index * 32 - 32;
    return `M${x} 28L${x + 16} 0L${x + 32} 0L${x + 16} 28Z`;
  });
  return (
    <svg height={28} viewBox="0 0 1200 28" width={1200}>
      <rect fill={canvas} height={28} width={1200} />
      <path d={stripes.join("")} fill={ink} />
    </svg>
  );
}

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        background: canvas,
        color: ink,
        display: "flex",
        flexDirection: "column",
        fontFamily: "Arial, sans-serif",
        height: "100%",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          flex: 1,
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px 48px",
        }}
      >
        <div style={{ alignItems: "center", display: "flex", gap: "18px" }}>
          <BrandMark size={64} />
          <div
            style={{
              fontFamily: "Archivo Black",
              fontSize: 36,
              letterSpacing: -1,
            }}
          >
            {siteConfig.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "Archivo Black",
              fontSize: 84,
              letterSpacing: -3,
              lineHeight: 0.98,
              maxWidth: 1000,
            }}
          >
            Remote operated excavator retrofit kit
          </div>
          <div
            style={{
              alignItems: "center",
              display: "flex",
              gap: "20px",
              marginTop: 34,
            }}
          >
            <div
              style={{
                background: ink,
                borderRadius: 999,
                color: paper,
                display: "flex",
                fontSize: 30,
                fontWeight: 700,
                padding: "14px 28px",
              }}
            >
              Any make, model or year
            </div>
            <div
              style={{
                background: signal,
                borderRadius: 999,
                color: "#ffffff",
                display: "flex",
                fontSize: 30,
                fontWeight: 700,
                padding: "14px 28px",
              }}
            >
              Installs in about two hours
            </div>
          </div>
        </div>
      </div>
      <HazardStripe />
    </div>,
    {
      ...size,
      fonts: [
        {
          name: "Archivo Black",
          data: archivoBlack,
          style: "normal",
          weight: 400,
        },
      ],
    },
  );
}
