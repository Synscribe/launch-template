export const VISUAL_IDS = [
  // Feature inventory (raw/feature-inventory.md). One visual per feature ID.
  "mechanical-actuation",
  "machine-agnostic-fitment",
  "two-hour-install",
  "manual-operation-preserved",
  "force-feedback-hydraulic-feel",
  "engine-audio",
  "remote-start-stop",
  "multi-machine-multi-site",
  "supervisor-takeover-safety",
  "camera-sensor-stack",
  "low-latency-link",
  "los-and-nlos",
] as const;

export type VisualId = (typeof VISUAL_IDS)[number];
