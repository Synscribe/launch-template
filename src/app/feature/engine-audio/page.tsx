import type { Metadata } from "next";

import {
  FeatureBoundary,
  FeatureCta,
  FeatureFaq,
  FeatureHero,
  FeatureOutcomes,
  FeaturePremise,
  FeatureRelatedLinks,
  FeatureSteps,
} from "@/app/feature/_components/feature-page-layout";
import { ProjectVisual } from "@/components/visuals/project-visual";
import { buildFaqJsonLd, createPageMetadata, serializeJsonLd } from "@/lib/seo";

const pagePath = "/feature/engine-audio";

export const metadata: Metadata = createPageMetadata({
  title: "Engine Audio for Remote Excavators",
  description:
    "Engine audio streams excavator sound to the remote operator, helping them hear engine load and track response while they watch the machine and work area.",
  path: pagePath,
  imagePath: `${pagePath}/opengraph-image`,
  imageAlt:
    "Engine audio streaming from an excavator to a remote operator station.",
});

const steps = [
  {
    title: "Capture sound at the excavator",
    description: "Audio from the working machine is collected at the source.",
  },
  {
    title: "Carry it over the remote link",
    description:
      "The sound stream travels with the control, camera and feedback data.",
  },
  {
    title: "Play it at the operator station",
    description:
      "The operator hears the excavator while watching the work area and moving the controls.",
  },
  {
    title: "Use sound as one more cue",
    description:
      "Changes in engine load or track response add context to what the operator sees and feels.",
  },
] as const;

const outcomes = [
  {
    title: "Hear engine load change",
    description:
      "The operator can listen for changes in the machine while judging movement through the camera views.",
  },
  {
    title: "Hear track response",
    description:
      "Sound adds context when the undercarriage loads, slips or changes contact with the ground.",
  },
  {
    title: "Keep more operating cues together",
    description:
      "Audio complements the visual and force-feedback paths at one remote station.",
  },
] as const;

const questions = [
  {
    question: "What does the operator hear?",
    answer:
      "The audio stream carries sound from the excavator so the operator can hear the engine and track response while working remotely.",
  },
  {
    question: "Is engine audio a safety alarm?",
    answer:
      "No. It is operating context, not a certified warning or safety system. Site alarms and procedures remain separate.",
  },
  {
    question: "Does audio replace the camera views?",
    answer:
      "No. Sound complements the visual and force-feedback information. The operator still needs the camera and sensor views to understand the work area.",
  },
  {
    question: "What happens if the audio stream is interrupted?",
    answer:
      "The exact degraded-link and connection-loss behavior should be confirmed for the deployment. The site procedure should define when remote work must pause.",
  },
  {
    question: "Does the feature analyze the sound automatically?",
    answer:
      "This page describes streamed engine audio for a human operator. It does not claim automated diagnosis or autonomous machine response.",
  },
] as const;

export default function EngineAudioPage() {
  return (
    <main id="main-content">
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(questions)),
        }}
        type="application/ld+json"
      />
      <FeatureHero
        ctaLabel="Hear a remote session"
        description="Engine audio streams sound from the excavator to the operator station. The operator can hear changes in load and track response while watching the machine and moving the controls."
        points={["Live machine sound", "Pairs with video and feedback"]}
        title="Engine audio keeps machine sound with the operator"
        visual={<ProjectVisual id="engine-audio" />}
        visualCaption="Sound from the excavator travels with the remote operating session."
      />
      <FeaturePremise
        description="Excavator operators listen as they work. A silent remote view removes a source of context they already use to judge machine response."
        details={[
          "Streaming the excavator's sound restores that listening path at the remote station.",
          "Audio remains one input among several. The operator still relies on the camera views, force feedback, site team and operating procedure.",
        ]}
        title="Operators already use the sound of the machine"
      />
      <FeatureSteps
        description="Engine audio travels from the working excavator to the same station where the operator sees and controls it."
        eyebrow="Audio path"
        steps={steps}
        title="Bring the machine sound into the remote session"
      />
      <FeatureOutcomes
        description="Audio makes remote operation less visually isolated while keeping its role clear."
        outcomes={outcomes}
        title="Listen for the response behind the movement"
      />
      <FeatureBoundary
        confirmed={[
          "Streams excavator sound to the operator station",
          "Carries engine and track context",
          "Works alongside video and force feedback",
          "Supports a human operator's judgement",
        ]}
        confirmFirst={[
          "Microphone placement on the target machine",
          "Audio behavior on the intended network",
          "Headset and site noise requirements",
          "Procedure for degraded or lost audio",
        ]}
        description="Engine audio adds context. It is not a safety alarm, diagnostic system or substitute for a clear view of the work area."
        title="Treat sound as context, not a safety system"
      />
      <FeatureFaq
        featureName="Engine audio"
        intro="Review the audio path with the network, operator station and site procedure as one system."
        questions={questions}
      />
      <FeatureRelatedLinks
        features={[
          {
            title: "Force feedback and hydraulic feel",
            description: "Add physical resistance from the machine controls.",
            href: "/feature/force-feedback-hydraulic-feel",
          },
          {
            title: "Low-latency link",
            description:
              "See how audio, video and control share the connection.",
            href: "/feature/low-latency-link",
          },
          {
            title: "Camera and sensor stack",
            description:
              "Build the operator's view of the excavator and work area.",
            href: "/feature/camera-sensor-stack",
          },
        ]}
      />
      <FeatureCta
        description="Listen to an excavator through the remote station and review how audio fits the operator's working setup."
        eyebrow="Hear the working machine"
        title="Add engine sound to the remote view"
      />
    </main>
  );
}
