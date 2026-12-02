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

const pagePath = "/feature/camera-sensor-stack";

export const metadata: Metadata = createPageMetadata({
  title: "Camera and Sensor Stack for Excavators",
  description:
    "Camera and sensor stack gives remote excavator operators multiple views and depth cues, with machine-specific placement around the cab, boom and work area.",
  path: pagePath,
  imagePath: `${pagePath}/opengraph-image`,
  imageAlt:
    "Multiple camera and sensor views surrounding a remotely operated excavator.",
});

const steps = [
  {
    title: "Map the operator's sight lines",
    description:
      "The setup starts with the machine, attachment, work area and views the task requires.",
  },
  {
    title: "Place cameras and sensors",
    description:
      "Equipment is positioned around the excavator to cover useful angles and add depth cues.",
  },
  {
    title: "Bring the feeds to one station",
    description:
      "The operator sees the selected views while controlling the excavator remotely.",
  },
  {
    title: "Check the actual work area",
    description:
      "The team verifies framing, visibility and limitations before the remote task begins.",
  },
] as const;

const outcomes = [
  {
    title: "See beyond one forward view",
    description:
      "Multiple angles help the operator understand the machine, attachment and surrounding work area.",
  },
  {
    title: "Add depth cues",
    description:
      "Sensor information can support distance and position judgement alongside the camera images.",
  },
  {
    title: "Match the view to the task",
    description:
      "Placement can be planned around the target excavator and work instead of relying on one fixed camera position.",
  },
] as const;

const questions = [
  {
    question: "How many cameras and sensors are included?",
    answer:
      "The feature inventory confirms multiple cameras and sensors but does not publish one fixed quantity. The machine and work area determine the useful placement.",
  },
  {
    question: "Does the system remove every blind spot?",
    answer:
      "No. The camera and sensor stack adds views and depth cues, but every setup still has limits. Those limits should be checked on the actual machine and work area.",
  },
  {
    question: "Are the views the same on every excavator?",
    answer:
      "No. Placement is machine-specific. The cab, boom, attachment, counterweight and intended task affect which angles are useful.",
  },
  {
    question: "Does the stack detect people automatically?",
    answer:
      "Detection can be part of the separate safety layer, but this page does not claim that every camera view includes automatic detection or an automatic machine response.",
  },
  {
    question: "Can cameras replace a site plan or spotter?",
    answer:
      "No. The contractor still defines the work area, exclusion controls, communication and any required spotter role.",
  },
] as const;

export default function CameraSensorStackPage() {
  return (
    <main id="main-content">
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(questions)),
        }}
        type="application/ld+json"
      />
      <FeatureHero
        ctaLabel="Map the operator view"
        description="The camera and sensor stack gives the remote operator several views of the excavator and work area. Placement is planned around the machine, attachment and task so the useful angles reach one station."
        points={["Multiple operator views", "Machine-specific placement"]}
        title="Camera and sensor stack builds the remote operator's view"
        visual={<ProjectVisual id="camera-sensor-stack" />}
        visualCaption="Several views and supporting sensors give the operator more context around the excavator."
      />
      <FeaturePremise
        description="An excavator operator needs to see the attachment, ground, machine position and activity around the work area. One generic camera angle cannot answer every part of that job."
        details={[
          "A camera and sensor stack brings several useful views to the remote station and adds depth cues where the setup supports them.",
          "The layout must be checked on the actual excavator. More feeds do not erase every blind spot or replace the site's operating controls.",
        ]}
        title="Remote work needs more than one angle"
      />
      <FeatureSteps
        description="The useful view begins with the task, then works backward to the camera and sensor positions on the excavator."
        eyebrow="Operator view"
        steps={steps}
        title="Build the view around the machine and the work"
      />
      <FeatureOutcomes
        description="The stack gives the operator more visual context while making the limits of each setup visible."
        outcomes={outcomes}
        title="Bring the important sight lines to one station"
      />
      <FeatureBoundary
        confirmed={[
          "Uses multiple cameras and sensors",
          "Provides machine and work-area views",
          "Adds depth cues for the operator",
          "Placement is adapted to the excavator",
        ]}
        confirmFirst={[
          "Number and type of devices",
          "Mounting positions for the task",
          "Remaining blind spots and visibility limits",
          "Behavior in dust, darkness and bad weather",
        ]}
        description="The feature adds multiple views and sensor cues. It does not promise complete visibility in every condition or on every excavator."
        title="Verify the view in the real work area"
      />
      <FeatureFaq
        featureName="Camera and sensor stack"
        intro="The equipment list matters less than whether the selected views cover the operator's actual decisions."
        questions={questions}
      />
      <FeatureRelatedLinks
        features={[
          {
            title: "Supervisor takeover and safety",
            description:
              "Connect work-area information to the supervisor role.",
            href: "/feature/supervisor-takeover-safety",
          },
          {
            title: "Engine audio",
            description: "Add machine sound to the visual information.",
            href: "/feature/engine-audio",
          },
          {
            title: "Low-latency link",
            description: "Carry camera, control and feedback data together.",
            href: "/feature/low-latency-link",
          },
        ]}
      />
      <FeatureCta
        description="Show us the excavator, attachment and intended work area. We will map the views that the operator needs to make the task practical."
        eyebrow="Start with the task"
        title="Plan the remote view around your excavator"
      />
    </main>
  );
}
