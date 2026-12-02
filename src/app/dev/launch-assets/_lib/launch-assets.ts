import type { VisualId } from "@/lib/visuals";

export type LaunchAssetTone = "tint" | "signal";

export type LaunchAsset = {
  id: string;
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  proof: readonly [string, string, string];
  tone: LaunchAssetTone;
  visualId: VisualId;
  visualLabel: string;
  width: number;
  height: number;
};

const MARKETPLACE_SIZE = { width: 1270, height: 760 } as const;

export const LAUNCH_ASSETS = [
  {
    id: "any-excavator",
    eyebrow: "Remote operated excavator retrofit kit",
    title: "Run the excavator",
    accent: "you already own.",
    description:
      "The kit fits any make, model or year. Your operator runs the machine from a site trailer, an office or another state.",
    proof: ["Any make, model or year", "Mixed fleets", "Machine stays stock"],
    tone: "signal",
    visualId: "machine-agnostic-fitment",
    visualLabel:
      "Excavators of different makes and years, each fitted with the same kit",
    ...MARKETPLACE_SIZE,
  },
  {
    id: "two-hour-install",
    eyebrow: "Installs on site",
    title: "Remote ready",
    accent: "in about two hours.",
    description:
      "Actuators clamp over the joysticks and pedals, and cameras mount on the machine. Unclamp the kit and the machine is back to stock.",
    proof: ["About two hours", "Nothing cut or spliced", "Still works by hand"],
    tone: "tint",
    visualId: "two-hour-install",
    visualLabel: "The install steps ticking off to ready to operate",
    ...MARKETPLACE_SIZE,
  },
  {
    id: "force-feedback",
    eyebrow: "Force feedback",
    title: "Feel the machine",
    accent: "from somewhere else.",
    description:
      "The kit moves the machine's own hydraulic controls, so the operator feels the bucket meet rock through the joysticks.",
    proof: ["Force feedback", "Engine sound", "Hydraulic feel"],
    tone: "signal",
    visualId: "force-feedback-hydraulic-feel",
    visualLabel: "Resistance rising in the joystick as the bucket hits rock",
    ...MARKETPLACE_SIZE,
  },
] as const satisfies readonly LaunchAsset[];

export function getLaunchAsset(id: string): LaunchAsset | undefined {
  return LAUNCH_ASSETS.find((asset) => asset.id === id);
}
