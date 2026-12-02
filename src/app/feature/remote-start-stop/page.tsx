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

const pagePath = "/feature/remote-start-stop";

export const metadata: Metadata = createPageMetadata({
  title: "Remote Start and Stop for Excavators",
  description:
    "Remote start and stop lets an operator manage an excavator from the remote station, reducing trips to the cab when the machine is ready and the site is cleared.",
  path: pagePath,
  imagePath: `${pagePath}/opengraph-image`,
  imageAlt:
    "Remote start and stop controls connecting an operator station to an excavator.",
});

const steps = [
  {
    title: "Confirm the machine and work area",
    description:
      "The operator follows the site pre-start procedure and verifies that the excavator is ready.",
  },
  {
    title: "Start from the operator station",
    description:
      "The start command reaches the fitted excavator without the operator walking to the cab.",
  },
  {
    title: "Complete the remote task",
    description:
      "The same human operator runs the machine through the remote controls.",
  },
  {
    title: "Stop from the station",
    description:
      "The operator can shut the machine down as part of the defined end-of-task procedure.",
  },
] as const;

const outcomes = [
  {
    title: "Reduce trips to the cab",
    description:
      "The operator can begin and end a prepared remote session from the station.",
  },
  {
    title: "Support restricted work areas",
    description:
      "The operator does not need to approach the machine simply to start or stop it.",
  },
  {
    title: "Make machine switching practical",
    description:
      "Remote start and stop supports a workflow where one operator moves between fitted excavators.",
  },
] as const;

const questions = [
  {
    question: "Can the operator start the excavator from the remote station?",
    answer:
      "Yes. The feature lets the operator start and stop a fitted excavator from the remote station after the site's pre-start conditions are met.",
  },
  {
    question: "Does remote start replace the pre-start inspection?",
    answer:
      "No. The site must still confirm the machine and work area are ready. Remote start changes where the command is sent, not the responsibility to inspect.",
  },
  {
    question: "Is remote stop an emergency-stop certification?",
    answer:
      "No certification claim is made here. Remote stop is an operating capability. Emergency-stop design, safe-state behavior and compliance must be confirmed for the deployment.",
  },
  {
    question: "Does the machine start automatically?",
    answer:
      "No. A human operator issues the command from the remote station. The feature does not schedule or autonomously start the excavator.",
  },
  {
    question: "Will it work on every excavator?",
    answer:
      "RemoteOperative is designed for mixed excavator fleets, but start and stop integration is confirmed for each make, model, year and machine setup.",
  },
] as const;

export default function RemoteStartStopPage() {
  return (
    <main id="main-content">
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(questions)),
        }}
        type="application/ld+json"
      />
      <FeatureHero
        ctaLabel="Review your machine"
        description="Remote start and stop lets the operator begin and end a prepared excavator session from the remote station. The operator stays at the controls instead of walking to the cab for each cycle."
        points={["Start and stop from the station", "Human command every time"]}
        title="Remote start and stop keeps the operator at the station"
        visual={<ProjectVisual id="remote-start-stop" />}
        visualCaption="The operator sends the start or stop command from the remote station."
      />
      <FeaturePremise
        description="Remote operation loses part of its value if the operator still has to approach the excavator just to turn it on or off."
        details={[
          "Remote start and stop keeps that basic machine command at the operator station.",
          "It does not remove the pre-start inspection, work-area check or site responsibility. The machine must be ready before the operator sends the command.",
        ]}
        title="A remote session should begin remotely"
      />
      <FeatureSteps
        description="The remote command sits inside a site procedure that begins with readiness and ends with a confirmed shutdown."
        eyebrow="Session control"
        steps={steps}
        title="Start prepared work and stop when it is complete"
      />
      <FeatureOutcomes
        description="The feature removes an unnecessary walk to the cab while preserving the checks that happen before work."
        outcomes={outcomes}
        title="Keep routine machine commands at the station"
      />
      <FeatureBoundary
        confirmed={[
          "Operator can start and stop a fitted excavator remotely",
          "Command comes from a human operator",
          "Supports remote machine switching",
          "Works with the broader retrofit system",
        ]}
        confirmFirst={[
          "Machine-specific start and stop integration",
          "Pre-start and shutdown procedure",
          "Safe-state and connection-loss behavior",
          "Emergency-stop and compliance requirements",
        ]}
        description="Remote start and stop is an operating capability. The project still needs a defined pre-start process, shutdown process and safe-state review."
        title="Remote control does not remove the machine check"
      />
      <FeatureFaq
        featureName="Remote start and stop"
        intro="Review normal operation and emergency behavior separately. This page does not turn one into the other."
        questions={questions}
      />
      <FeatureRelatedLinks
        features={[
          {
            title: "Multi-machine, multi-site",
            description: "Switch between fitted excavators from one station.",
            href: "/feature/multi-machine-multi-site",
          },
          {
            title: "Supervisor takeover and safety",
            description: "Review the separate supervisor control path.",
            href: "/feature/supervisor-takeover-safety",
          },
          {
            title: "LOS and NLOS operation",
            description: "Choose an operator location that fits the site.",
            href: "/feature/los-and-nlos",
          },
        ]}
      />
      <FeatureCta
        description="Share the excavator and site procedure so we can review how start and stop fit the first deployment."
        eyebrow="Plan the complete session"
        title="Confirm remote start and stop on your machine"
      />
    </main>
  );
}
