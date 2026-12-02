import {
  createFeatureOpenGraphImage,
  featureOpenGraphContentType,
  featureOpenGraphSize,
} from "@/app/feature/_components/feature-opengraph-image";

export const alt =
  "Multiple camera and sensor views surrounding a remotely operated excavator.";
export const size = featureOpenGraphSize;
export const contentType = featureOpenGraphContentType;

export default function OpenGraphImage() {
  return createFeatureOpenGraphImage({
    title: "Camera and sensor stack",
    description: "Build the operator view around the work.",
    steps: ["Map sight lines", "Place the devices", "Check the work area"],
  });
}
