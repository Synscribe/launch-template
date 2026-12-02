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

const pagePath = "/feature/los-and-nlos";

export const metadata: Metadata = createPageMetadata({
  title: "LOS and NLOS Operation for Excavators",
  description:
    "LOS and NLOS operation lets an excavator operator work within sight of the machine or from a trailer, office or another location when the network supports it.",
  path: pagePath,
  imagePath: `${pagePath}/opengraph-image`,
  imageAlt:
    "Line-of-sight and non-line-of-sight operator locations connected to an excavator.",
});

const steps = [
  {
    title: "Choose the operating location",
    description:
      "Start with the task and decide whether the operator should remain within sight or work from a separate location.",
  },
  {
    title: "Map the network path",
    description:
      "Confirm how the station and excavator will connect at the actual distance and site.",
  },
  {
    title: "Verify the machine view",
    description:
      "Check camera angles, sensor cues, audio, feedback and site support before control begins.",
  },
  {
    title: "Operate under the approved procedure",
    description:
      "The human operator runs one excavator while the site follows its communication and connection-loss plan.",
  },
] as const;

const outcomes = [
  {
    title: "Stay near the work without sitting in the cab",
    description:
      "Line-of-sight operation can move the operator away from the machine while keeping the site visible.",
  },
  {
    title: "Work from a protected location",
    description:
      "A trailer or office can separate the operator from dust, weather or a restricted area when the deployment supports it.",
  },
  {
    title: "Reach another work location",
    description:
      "Non-line-of-sight operation can connect farther sites when the network, views and site support are approved.",
  },
] as const;

const questions = [
  {
    question: "What do LOS and NLOS mean?",
    answer:
      "LOS means the operator remains within line of sight of the excavator. NLOS means the operator works without a direct view, using the remote camera, sensor, audio and feedback system.",
  },
  {
    question: "Where can the remote station be located?",
    answer:
      "Possible locations include the work site, a trailer, an office or another approved location. The actual choice depends on the network, machine view and site procedure.",
  },
  {
    question: "What is the maximum operating range?",
    answer:
      "No universal distance is published on this page. Range depends on the network and deployment, so the actual operator and machine locations must be tested.",
  },
  {
    question: "Can the operator work from another state?",
    answer:
      "The feature inventory includes another state as a possible NLOS example. It is not a guarantee for every network, site or jurisdiction. The deployment still needs technical and regulatory review.",
  },
  {
    question: "Does NLOS operation make the excavator autonomous?",
    answer:
      "No. A human operator controls the excavator from another location. Site support, communications and operating responsibility remain required.",
  },
] as const;

export default function LosAndNlosPage() {
  return (
    <main id="main-content">
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(questions)),
        }}
        type="application/ld+json"
      />
      <FeatureHero
        ctaLabel="Map your operator location"
        description="LOS and NLOS operation lets the human operator work within sight of the excavator or from a separate location. The right setup depends on the site, machine view, network and operating procedure."
        points={[
          "On-site or separate location",
          "Network checked for the deployment",
        ]}
        title="LOS and NLOS operation fits the operator to the site"
        visual={<ProjectVisual id="los-and-nlos" />}
        visualCaption="The operator can remain near the site or connect from another approved location."
      />
      <FeaturePremise
        description="Different jobs need different separation between the operator and excavator. Some call for an on-site view. Others benefit from a trailer, office or farther location."
        details={[
          "The remote system supports both line-of-sight and non-line-of-sight operating setups.",
          "Distance alone does not define a workable deployment. The network, camera coverage, site team and loss-of-link procedure must support the chosen location.",
        ]}
        title="The safest seat is not always in the same place"
      />
      <FeatureSteps
        description="Operator location is a deployment decision made from the task, network, machine view and site support."
        eyebrow="Location planning"
        steps={steps}
        title="Choose the location, then prove the connection"
      />
      <FeatureOutcomes
        description="LOS and NLOS options let the project choose an operator location that fits the work instead of one fixed distance."
        outcomes={outcomes}
        title="Place the operator where the job makes sense"
      />
      <FeatureBoundary
        confirmed={[
          "Supports line-of-sight operation",
          "Supports non-line-of-sight operation",
          "Operator may work from a trailer, office or farther location",
          "Human operator controls the excavator",
        ]}
        confirmFirst={[
          "Exact operator and excavator locations",
          "Network coverage, capacity and latency",
          "Camera view and site communication",
          "Range, jurisdiction and connection-loss requirements",
        ]}
        description="The feature supports several location types, but it does not promise a universal range or network. Approve the actual operator-to-machine path before work begins."
        title="Location is possible only when the full path works"
      />
      <FeatureFaq
        featureName="LOS and NLOS operation"
        intro="Plan the operator location with the network, work-area visibility and local requirements in the same review."
        questions={questions}
      />
      <FeatureRelatedLinks
        features={[
          {
            title: "Multi-machine, multi-site",
            description: "Switch between fitted excavators and work locations.",
            href: "/feature/multi-machine-multi-site",
          },
          {
            title: "Camera and sensor stack",
            description: "Build the remote view for the selected site.",
            href: "/feature/camera-sensor-stack",
          },
          {
            title: "Low-latency link",
            description: "Review the network that carries the remote session.",
            href: "/feature/low-latency-link",
          },
        ]}
      />
      <FeatureCta
        description="Share where the operator will sit, where the excavator will work and what network is available. We will map the checks required for that path."
        eyebrow="Start with both locations"
        title="Plan the operator-to-excavator connection"
      />
    </main>
  );
}
