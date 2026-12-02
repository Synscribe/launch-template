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

import {
  BuyerJourneysVisual,
  ConversionPathVisual,
  InformationArchitectureVisual,
  InternalLinksVisual,
  MeasurementPlanVisual,
  MonitoringVisual,
  OfferAndAudienceVisual,
  PageMeaningVisual,
  ProofAndTrustVisual,
  ReleaseGatesVisual,
  ReusablePagesVisual,
  SaasHeroVisual,
  SearchIntentVisual,
  SeoLandingHeroVisual,
  StartupHeroVisual,
  UrlDecisionsVisual,
  UrlInventoryVisual,
} from "./placeholder-visual-components";

export type VisualStatus = "project" | "template-placeholder";

type VisualMetadata = {
  label: string;
  motionPattern: string | null;
  status: VisualStatus;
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

const staticTemplateVisual = {
  motionPattern: null,
  status: "template-placeholder",
} as const;

const visualSources = {
  "mechanical-actuation": {
    kind: "component",
    label: "Mechanical actuation",
    motionPattern: "mirrored stick",
    status: "project",
    component: MechanicalActuationVisual,
  },
  "machine-agnostic-fitment": {
    kind: "component",
    label: "Machine-agnostic fitment",
    motionPattern: "text morph",
    status: "project",
    component: MachineAgnosticFitmentVisual,
  },
  "two-hour-install": {
    kind: "component",
    label: "Two-hour install",
    motionPattern: "drawing rail",
    status: "project",
    component: TwoHourInstallVisual,
  },
  "manual-operation-preserved": {
    kind: "component",
    label: "Manual operation preserved",
    motionPattern: "channel switch",
    status: "project",
    component: ManualOperationPreservedVisual,
  },
  "force-feedback-hydraulic-feel": {
    kind: "component",
    label: "Force feedback and hydraulic feel",
    motionPattern: "drawn force trace",
    status: "project",
    component: ForceFeedbackVisual,
  },
  "engine-audio": {
    kind: "component",
    label: "Engine audio",
    motionPattern: "load-driven waveform",
    status: "project",
    component: EngineAudioVisual,
  },
  "remote-start-stop": {
    kind: "component",
    label: "Remote start and stop",
    motionPattern: "needle gauge and event log",
    status: "project",
    component: RemoteStartStopVisual,
  },
  "multi-machine-multi-site": {
    kind: "component",
    label: "Multi-machine, multi-site",
    motionPattern: "control hop",
    status: "project",
    component: MultiMachineMultiSiteVisual,
  },
  "supervisor-takeover-safety": {
    kind: "component",
    label: "Supervisor takeover and safety",
    motionPattern: "control handoff",
    status: "project",
    component: SupervisorTakeoverVisual,
  },
  "camera-sensor-stack": {
    kind: "component",
    label: "Camera and sensor stack",
    motionPattern: "opening view cones",
    status: "project",
    component: CameraSensorStackVisual,
  },
  "low-latency-link": {
    kind: "component",
    label: "Low-latency link",
    motionPattern: "two-way streams and link check",
    status: "project",
    component: LowLatencyLinkVisual,
  },
  "los-and-nlos": {
    kind: "component",
    label: "Line of sight and out of sight",
    motionPattern: "distance slider",
    status: "project",
    component: LosAndNlosVisual,
  },
  "placeholder-website-migration-overview": {
    ...staticTemplateVisual,
    kind: "image",
    label: "Website migration overview",
    src: "/media/uses/placeholder-website-migration-overview.svg",
    alt: "A reviewed route map connecting old website URLs to their launch destinations.",
  },
  "saas-rebuild-overview": {
    ...staticTemplateVisual,
    kind: "component",
    label: "SaaS website rebuild overview",
    component: SaasHeroVisual,
  },
  "startup-launch-overview": {
    ...staticTemplateVisual,
    kind: "component",
    label: "Startup launch overview",
    component: StartupHeroVisual,
  },
  "seo-landing-page-overview": {
    ...staticTemplateVisual,
    kind: "component",
    label: "SEO landing-page overview",
    component: SeoLandingHeroVisual,
  },
  "url-inventory": {
    ...staticTemplateVisual,
    kind: "component",
    label: "URL inventory",
    component: UrlInventoryVisual,
  },
  "url-decisions": {
    kind: "component",
    label: "URL decisions",
    motionPattern: "handoff arrow",
    status: "template-placeholder",
    component: UrlDecisionsVisual,
  },
  "page-meaning": {
    ...staticTemplateVisual,
    kind: "component",
    label: "Page meaning",
    component: PageMeaningVisual,
  },
  "release-gates": {
    ...staticTemplateVisual,
    kind: "component",
    label: "Release gates",
    component: ReleaseGatesVisual,
  },
  "post-launch-monitoring": {
    kind: "component",
    label: "Post-launch monitoring",
    motionPattern: "staggered chart reveal",
    status: "template-placeholder",
    component: MonitoringVisual,
  },
  "offer-and-audience": {
    ...staticTemplateVisual,
    kind: "component",
    label: "Offer and audience",
    component: OfferAndAudienceVisual,
  },
  "conversion-path": {
    ...staticTemplateVisual,
    kind: "component",
    label: "Conversion path",
    component: ConversionPathVisual,
  },
  "proof-and-trust": {
    ...staticTemplateVisual,
    kind: "component",
    label: "Proof and trust",
    component: ProofAndTrustVisual,
  },
  "measurement-plan": {
    ...staticTemplateVisual,
    kind: "component",
    label: "Measurement plan",
    component: MeasurementPlanVisual,
  },
  "buyer-journeys": {
    ...staticTemplateVisual,
    kind: "component",
    label: "Buyer journeys",
    component: BuyerJourneysVisual,
  },
  "information-architecture": {
    ...staticTemplateVisual,
    kind: "component",
    label: "Information architecture",
    component: InformationArchitectureVisual,
  },
  "reusable-pages": {
    ...staticTemplateVisual,
    kind: "component",
    label: "Reusable pages",
    component: ReusablePagesVisual,
  },
  "search-intent": {
    ...staticTemplateVisual,
    kind: "component",
    label: "Search intent",
    component: SearchIntentVisual,
  },
  "internal-links": {
    ...staticTemplateVisual,
    kind: "component",
    label: "Internal links",
    component: InternalLinksVisual,
  },
} satisfies Record<VisualId, VisualSource>;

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
