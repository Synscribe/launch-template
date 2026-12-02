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

const pagePath = "/feature/force-feedback-hydraulic-feel";

export const metadata: Metadata = createPageMetadata({
  title: "Force Feedback and Hydraulic Feel",
  description:
    "Force feedback and hydraulic feel return resistance from excavator controls to the remote operator, adding physical context to camera views and engine audio.",
  path: pagePath,
  imagePath: `${pagePath}/opengraph-image`,
  imageAlt:
    "Force feedback returning hydraulic resistance from an excavator control to a remote joystick.",
});

const steps = [
  {
    title: "The operator moves the remote control",
    description:
      "A human operator commands the boom, arm, bucket or tracks from the remote station.",
  },
  {
    title: "The actuator moves the cab control",
    description:
      "The physical connection applies that command to the excavator's own joystick or pedal.",
  },
  {
    title: "The machine pushes back",
    description:
      "Resistance at the control creates a return path through the actuator and remote link.",
  },
  {
    title: "The operator feels the response",
    description:
      "The remote control adds physical context alongside the camera view and engine sound.",
  },
] as const;

const outcomes = [
  {
    title: "Feel more than control travel",
    description:
      "The return path can communicate resistance from the machine instead of sending movement in only one direction.",
  },
  {
    title: "Combine physical and visual cues",
    description:
      "Force feedback works with camera views and engine audio to give the operator more context.",
  },
  {
    title: "Keep the hydraulic response in the loop",
    description:
      "The feedback path begins at the excavator's existing physical controls, where hydraulic behavior reaches the operator's hand.",
  },
] as const;

const questions = [
  {
    question: "What creates the force feedback?",
    answer:
      "The actuator is physically connected to the excavator's control. Resistance at that control can travel back through the system toward the operator's remote joystick.",
  },
  {
    question: "Does it recreate every sensation from the cab?",
    answer:
      "The feature provides a physical return path from the controls. No public benchmark currently defines an exact force range or a complete match to every cab sensation.",
  },
  {
    question: "Is there a published response-time figure?",
    answer:
      "No public response-time benchmark is provided on this page. RemoteOperative should confirm current performance and test conditions during the technical review.",
  },
  {
    question: "Does force feedback replace the cameras?",
    answer:
      "No. It adds physical context. The operator still uses the camera and sensor views, engine audio and site procedures to understand the work area.",
  },
  {
    question: "Is a human still operating the excavator?",
    answer:
      "Yes. Force feedback supports a human operator's judgement. It does not automate machine movement.",
  },
] as const;

export default function ForceFeedbackPage() {
  return (
    <main id="main-content">
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(questions)),
        }}
        type="application/ld+json"
      />
      <FeatureHero
        ctaLabel="Feel the control path"
        description="Force feedback carries resistance from the excavator's physical controls toward the remote joystick. The operator gets a hydraulic response to feel alongside the camera view and engine sound."
        points={["Physical return path", "Works with sight and sound"]}
        title="Force feedback and hydraulic feel reach the operator"
        visual={<ProjectVisual id="force-feedback-hydraulic-feel" />}
        visualCaption="A change in resistance at the excavator travels back toward the remote controls."
      />
      <FeaturePremise
        description="A camera shows movement, but it does not tell the operator everything the machine is pushing against. Excavator work also depends on resistance felt through the controls."
        details={[
          "Mechanical actuation creates a two-way physical connection at the machine's own joystick or pedal.",
          "That return path gives the operator another source of context. It supports judgement rather than replacing the view, sound or site team.",
        ]}
        title="The operator needs more than a picture"
      />
      <FeatureSteps
        description="The same physical connection that moves the excavator's control also creates a path for resistance to return."
        eyebrow="Feedback path"
        steps={steps}
        title="From the excavator back to the operator's hand"
      />
      <FeatureOutcomes
        description="Physical feedback adds a distinct control cue without pretending to replace every sensation available in the cab."
        outcomes={outcomes}
        title="Add machine resistance to the remote view"
      />
      <FeatureBoundary
        confirmed={[
          "Bilateral force path through the physical controls",
          "Feedback reaches the remote operator station",
          "Works alongside camera views and engine audio",
          "Human operator remains responsible",
        ]}
        confirmFirst={[
          "Current force range and tuning",
          "Response under the intended network",
          "Behavior for the target machine and task",
          "Operator training and acceptance test",
        ]}
        description="The mechanism is clear. Public measured performance is not. Review force range, tuning and response on the intended excavator before deployment."
        title="Test the feel on the actual machine"
      />
      <FeatureFaq
        featureName="Force feedback and hydraulic feel"
        intro="The feature explains the return mechanism. Measured performance belongs in the technical review and machine test."
        questions={questions}
      />
      <FeatureRelatedLinks
        features={[
          {
            title: "Mechanical actuation",
            description:
              "See the physical connection that creates the return path.",
            href: "/feature/mechanical-actuation",
          },
          {
            title: "Engine audio",
            description: "Add the sound of load and track response.",
            href: "/feature/engine-audio",
          },
          {
            title: "Low-latency link",
            description: "See how control, feedback and video travel together.",
            href: "/feature/low-latency-link",
          },
        ]}
      />
      <FeatureCta
        description="Try the remote controls against a real excavator and review the feedback path for the work your operators perform."
        eyebrow="Experience the machine response"
        title="Put hydraulic feel in the operator's hands"
      />
    </main>
  );
}
