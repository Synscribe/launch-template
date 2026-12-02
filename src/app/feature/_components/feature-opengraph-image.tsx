import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const featureOpenGraphSize = { width: 1200, height: 630 };
export const featureOpenGraphContentType = "image/png";

const archivoBlack = await readFile(
  join(process.cwd(), "assets/fonts/ArchivoBlack-Regular.ttf"),
);

const canvas = "#ffc61a";
const paper = "#fff6d6";
const ink = "#17140c";
const signal = "#e8430a";
const muted = "#756a3b";

function BrandMark() {
  return (
    <svg height="54" viewBox="0 0 48 48" width="54">
      <rect fill={ink} height="48" rx="13" width="48" />
      <rect fill={canvas} height="5" rx="2.5" width="22" x="9" y="35" />
      <path d="M15 35l3-5h6l3 5z" fill={canvas} />
      <path
        d="M21 31l5-14"
        stroke={canvas}
        strokeLinecap="round"
        strokeWidth="3.5"
      />
      <circle cx="27" cy="15" fill={signal} r="5" />
      <path
        d="M31.5 8.1A8 8 0 0 1 35 15M33.5 4.2A12.5 12.5 0 0 1 39.5 15"
        fill="none"
        stroke={signal}
        strokeLinecap="round"
        strokeWidth="2.5"
      />
    </svg>
  );
}

function FlowStep({
  label,
  emphasized = false,
}: {
  label: string;
  emphasized?: boolean;
}) {
  return (
    <div
      style={{
        alignItems: "center",
        background: emphasized ? signal : paper,
        border: `3px solid ${ink}`,
        borderRadius: 22,
        color: emphasized ? "white" : ink,
        display: "flex",
        fontSize: 23,
        fontWeight: 700,
        justifyContent: "center",
        minHeight: 76,
        padding: "12px 20px",
        textAlign: "center",
        width: "100%",
      }}
    >
      {label}
    </div>
  );
}

type FeatureOpenGraphInput = {
  title: string;
  description: string;
  steps: readonly [string, string, string];
};

export function createFeatureOpenGraphImage({
  title,
  description,
  steps,
}: FeatureOpenGraphInput) {
  return new ImageResponse(
    <div
      style={{
        background: canvas,
        color: ink,
        display: "flex",
        flexDirection: "column",
        fontFamily: "Arial, sans-serif",
        height: "100%",
        padding: "48px 62px",
        width: "100%",
      }}
    >
      <div style={{ alignItems: "center", display: "flex", gap: 16 }}>
        <BrandMark />
        <div
          style={{
            fontFamily: "Archivo Black",
            fontSize: 31,
            letterSpacing: -1,
          }}
        >
          {siteConfig.name}
        </div>
      </div>

      <div
        style={{
          alignItems: "center",
          display: "flex",
          flex: 1,
          gap: 48,
          justifyContent: "space-between",
          paddingTop: 34,
        }}
      >
        <div
          style={{ display: "flex", flexDirection: "column", maxWidth: 690 }}
        >
          <div
            style={{
              color: signal,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            Excavator teleoperation
          </div>
          <div
            style={{
              fontFamily: "Archivo Black",
              fontSize: title.length > 34 ? 58 : 66,
              letterSpacing: -2.5,
              lineHeight: 0.98,
              marginTop: 22,
            }}
          >
            {title}
          </div>
          <div
            style={{
              color: muted,
              fontSize: 27,
              fontWeight: 700,
              lineHeight: 1.25,
              marginTop: 24,
              maxWidth: 650,
            }}
          >
            {description}
          </div>
        </div>

        <div
          style={{
            alignItems: "center",
            background: "rgba(255, 246, 214, 0.58)",
            border: `3px solid ${ink}`,
            borderRadius: 32,
            display: "flex",
            flexDirection: "column",
            padding: 26,
            width: 350,
          }}
        >
          {steps.map((step, index) => (
            <div
              key={step}
              style={{
                display: "flex",
                flexDirection: "column",
                width: "100%",
              }}
            >
              {index > 0 ? (
                <div
                  style={{
                    alignSelf: "center",
                    color: ink,
                    display: "flex",
                    fontSize: 30,
                    padding: 5,
                  }}
                >
                  ↓
                </div>
              ) : null}
              <FlowStep emphasized={index === 1} label={step} />
            </div>
          ))}
        </div>
      </div>
    </div>,
    {
      ...featureOpenGraphSize,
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
