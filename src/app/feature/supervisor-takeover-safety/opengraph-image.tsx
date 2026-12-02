import {
  createFeatureOpenGraphImage,
  featureOpenGraphContentType,
  featureOpenGraphSize,
} from "@/app/feature/_components/feature-opengraph-image";

export const alt =
  "Supervisor takeover path and detection zone around a remotely operated excavator.";
export const size = featureOpenGraphSize;
export const contentType = featureOpenGraphContentType;

export default function OpenGraphImage() {
  return createFeatureOpenGraphImage({
    title: "Supervisor takeover and safety",
    description: "Add a separate human intervention path.",
    steps: ["Monitor the session", "Take control", "Confirm and return"],
  });
}
