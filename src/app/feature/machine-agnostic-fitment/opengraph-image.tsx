import {
  createFeatureOpenGraphImage,
  featureOpenGraphContentType,
  featureOpenGraphSize,
} from "@/app/feature/_components/feature-opengraph-image";

export const alt =
  "Machine-agnostic fitment for different excavator makes, models and years.";
export const size = featureOpenGraphSize;
export const contentType = featureOpenGraphContentType;

export default function OpenGraphImage() {
  return createFeatureOpenGraphImage({
    title: "Machine-agnostic fitment",
    description: "Fit mixed makes, models and years.",
    steps: [
      "Identify the machine",
      "Match the controls",
      "Use one remote station",
    ],
  });
}
