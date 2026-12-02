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

const pagePath = "/feature/low-latency-link";

export const metadata: Metadata = createPageMetadata({
  title: "Low-Latency Link for Excavator Control",
  description:
    "Low-latency link carries excavator control, video, engine audio and force feedback together, with connection quality shown before remote work starts.",
  path: pagePath,
  imagePath: `${pagePath}/opengraph-image`,
  imageAlt:
    "Low-latency link carrying control, video, engine audio and force feedback for an excavator.",
});

const steps = [
  {
    title: "Connect the excavator and station",
    description:
      "The deployment establishes the network path for the intended operator and machine locations.",
  },
  {
    title: "Check link quality before starting",
    description:
      "The operator reviews the connection before the excavator enters remote work.",
  },
  {
    title: "Carry the operating streams together",
    description:
      "Control, camera views, engine audio and force feedback travel over the remote link.",
  },
  {
    title: "Follow the degraded-link procedure",
    description:
      "The deployment defines when work pauses and how the machine reaches its required state if the link changes.",
  },
] as const;

const outcomes = [
  {
    title: "Keep command and response together",
    description:
      "The remote session carries the operator's commands and the machine information needed to judge them.",
  },
  {
    title: "Check the link before movement",
    description:
      "Connection quality is surfaced before the operator starts the remote task.",
  },
  {
    title: "Use one network plan",
    description:
      "Video, audio, control and feedback can be reviewed as one operating connection instead of isolated features.",
  },
] as const;

const questions = [
  {
    question: "What travels over the low-latency link?",
    answer:
      "The link carries control commands, camera video, engine audio and force feedback between the operator station and the fitted excavator.",
  },
  {
    question: "What is the exact latency?",
    answer:
      "No public millisecond figure is provided on this page. Current latency, test conditions and acceptable performance should be reviewed for the intended network and work.",
  },
  {
    question: "Can the operator see link quality before starting?",
    answer:
      "Yes. The feature inventory states that link quality is shown before remote operation begins.",
  },
  {
    question: "What happens if the connection degrades or drops?",
    answer:
      "The exact warning, control and safe-state behavior is a deployment requirement that must be confirmed. The site procedure should define when work pauses.",
  },
  {
    question: "Does a low-latency link make the excavator autonomous?",
    answer:
      "No. The connection carries information for a human operator. It does not make operating decisions or move the machine on its own.",
  },
] as const;

export default function LowLatencyLinkPage() {
  return (
    <main id="main-content">
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(questions)),
        }}
        type="application/ld+json"
      />
      <FeatureHero
        ctaLabel="Review your connection"
        description="The low-latency link carries control, camera video, engine audio and force feedback between the operator and excavator. Link quality is checked before the remote task begins."
        points={[
          "One link for operating streams",
          "Quality shown before start",
        ]}
        title="Low-latency link keeps control and machine response together"
        visual={<ProjectVisual id="low-latency-link" />}
        visualCaption="Control, video, audio and force feedback share the remote operating link."
      />
      <FeaturePremise
        description="Remote excavator control depends on more than sending joystick commands. The operator also needs the machine's view, sound and physical response in time to judge the next movement."
        details={[
          "The remote link carries these operating streams as one working system.",
          "The connection still needs a deployment-specific review. Public copy should not turn the term low latency into an unsupported millisecond or distance promise.",
        ]}
        title="The operator needs the machine to answer"
      />
      <FeatureSteps
        description="Connection readiness comes before machine movement, and degraded-link behavior belongs in the operating procedure."
        eyebrow="Connection path"
        steps={steps}
        title="Check the link, then carry the full session"
      />
      <FeatureOutcomes
        description="The link joins the command and feedback paths while making connection readiness part of the start decision."
        outcomes={outcomes}
        title="Treat the network as part of the control system"
      />
      <FeatureBoundary
        confirmed={[
          "Carries control, video, engine audio and force feedback",
          "Reports link quality before operation",
          "Supports remote excavator sessions",
          "Human operator remains responsible",
        ]}
        confirmFirst={[
          "Measured latency on the intended network",
          "Bandwidth and network requirements",
          "Warning thresholds and degraded-link behavior",
          "Connection-loss and safe-state procedure",
        ]}
        description="The feature inventory does not publish a millisecond figure, bandwidth requirement or loss-of-link behavior. Those values must be reviewed for the intended deployment."
        title="Measure the link on the network you will use"
      />
      <FeatureFaq
        featureName="Low-latency link"
        intro="Ask for measured performance, test conditions and loss-of-link behavior before approving remote work."
        questions={questions}
      />
      <FeatureRelatedLinks
        features={[
          {
            title: "Force feedback and hydraulic feel",
            description:
              "See the physical response carried back to the operator.",
            href: "/feature/force-feedback-hydraulic-feel",
          },
          {
            title: "Engine audio",
            description: "Hear how machine sound joins the session.",
            href: "/feature/engine-audio",
          },
          {
            title: "LOS and NLOS operation",
            description:
              "Review possible operator locations and network conditions.",
            href: "/feature/los-and-nlos",
          },
        ]}
      />
      <FeatureCta
        description="Bring the operator location, excavator site and available network. We will review the connection path and the tests required before work."
        eyebrow="Start with the real network"
        title="Check the remote link before moving the machine"
      />
    </main>
  );
}
