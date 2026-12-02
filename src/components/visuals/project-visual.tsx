import type { ComponentType } from "react";
import Image, { type ImageProps } from "next/image";

import { VISUAL_IDS, type VisualId } from "../../lib/visuals";

import MechanicalActuationVisual from "./visuals/mechanical-actuation.client";
import MachineAgnosticFitmentVisual from "./visuals/machine-agnostic-fitment.client";
import TwoHourInstallVisual from "./visuals/two-hour-install.client";
import ManualOperationPreservedVisual from "./visuals/manual-operation-preserved.client";
import ForceFeedbackVisual from "./visuals/force-feedback-hydraulic-feel.client";
import EngineAudioVisual from "./visuals/engine-audio.client";
import RemoteStartStopVisual from "./visuals/remote-start-stop.client";
import MultiMachineMultiSiteVisual from "./visuals/multi-machine-multi-site.client";
import SupervisorTakeoverVisual from "./visuals/supervisor-takeover-safety.client";
import CameraSensorStackVisual from "./visuals/camera-sensor-stack.client";
import LowLatencyLinkVisual from "./visuals/low-latency-link.client";
import LosAndNlosVisual from "./visuals/los-and-nlos.client";

type VisualMetadata = {
  label: string;
  motionPattern: string | null;
};

type ComponentVisualSource = VisualMetadata & {
  kind: "component";
  component: ComponentType;
};

type ImageVisualSource = VisualMetadata & {
  kind: "image";
  src: ImageProps["src"];
  alt: string;
};

export type VisualSource = ComponentVisualSource | ImageVisualSource;

const visualSources: Record<VisualId, VisualSource> = {
  "mechanical-actuation": {
    kind: "component",
    label: "Mechanical actuation",
    motionPattern: "mirrored linkage",
    component: MechanicalActuationVisual,
  },
  "machine-agnostic-fitment": {
    kind: "component",
    label: "Machine-agnostic fitment",
    motionPattern: "machine morph, fixed kit",
    component: MachineAgnosticFitmentVisual,
  },
  "two-hour-install": {
    kind: "component",
    label: "Two-hour install",
    motionPattern: "snap-on assembly",
    component: TwoHourInstallVisual,
  },
  "manual-operation-preserved": {
    kind: "component",
    label: "Manual operation preserved",
    motionPattern: "seat swap",
    component: ManualOperationPreservedVisual,
  },
  "force-feedback-hydraulic-feel": {
    kind: "component",
    label: "Force feedback and hydraulic feel",
    motionPattern: "rock-hit kickback",
    component: ForceFeedbackVisual,
  },
  "engine-audio": {
    kind: "component",
    label: "Engine audio",
    motionPattern: "playhead sound clip",
    component: EngineAudioVisual,
  },
  "remote-start-stop": {
    kind: "component",
    label: "Remote start and stop",
    motionPattern: "switch and wake",
    component: RemoteStartStopVisual,
  },
  "multi-machine-multi-site": {
    kind: "component",
    label: "Multi-machine, multi-site",
    motionPattern: "link hop",
    component: MultiMachineMultiSiteVisual,
  },
  "supervisor-takeover-safety": {
    kind: "component",
    label: "Supervisor takeover and safety",
    motionPattern: "zone breach and takeover",
    component: SupervisorTakeoverVisual,
  },
  "camera-sensor-stack": {
    kind: "component",
    label: "Camera and sensor stack",
    motionPattern: "camera tune-in",
    component: CameraSensorStackVisual,
  },
  "low-latency-link": {
    kind: "component",
    label: "Low-latency link",
    motionPattern: "braided streams",
    component: LowLatencyLinkVisual,
  },
  "los-and-nlos": {
    kind: "component",
    label: "Line of sight and out of sight",
    motionPattern: "pull-back zoom",
    component: LosAndNlosVisual,
  },
};

export const VISUAL_ENTRIES = VISUAL_IDS.map((id) => ({
  id,
  ...visualSources[id],
}));

export function getVisualSource(id: VisualId): VisualSource {
  return visualSources[id];
}

export function ProjectVisual({
  id,
  priority = false,
  sizes = "(min-width: 1024px) 42vw, 100vw",
}: {
  id: VisualId;
  priority?: boolean;
  sizes?: string;
}) {
  const source = visualSources[id];

  if (source.kind === "component") {
    const Visual = source.component;
    return (
      <div data-visual-id={id}>
        <Visual />
      </div>
    );
  }

  return (
    <figure
      className="relative aspect-[4/3] min-w-0 overflow-hidden rounded-[1.75rem] border border-ink/10 bg-paper shadow-[0_24px_70px_rgba(23,20,12,0.07)]"
      data-visual-id={id}
    >
      <Image
        alt={source.alt}
        className="object-cover"
        fill
        priority={priority}
        sizes={sizes}
        src={source.src}
      />
    </figure>
  );
}
