import {
  createFeatureOpenGraphImage,
  featureOpenGraphContentType,
  featureOpenGraphSize,
} from "@/app/feature/_components/feature-opengraph-image";

export const alt =
  "Force feedback returning hydraulic resistance from an excavator control to a remote joystick.";
export const size = featureOpenGraphSize;
export const contentType = featureOpenGraphContentType;

export default function OpenGraphImage() {
  return createFeatureOpenGraphImage({
    title: "Force feedback and hydraulic feel",
    description: "Return machine resistance to the operator.",
    steps: [
      "Operator command",
      "Machine resistance",
      "Feedback at the controls",
    ],
  });
}
