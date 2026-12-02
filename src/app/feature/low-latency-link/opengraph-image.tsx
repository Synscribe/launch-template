import {
  createFeatureOpenGraphImage,
  featureOpenGraphContentType,
  featureOpenGraphSize,
} from "@/app/feature/_components/feature-opengraph-image";

export const alt =
  "Low-latency link carrying control, video, engine audio and force feedback for an excavator.";
export const size = featureOpenGraphSize;
export const contentType = featureOpenGraphContentType;

export default function OpenGraphImage() {
  return createFeatureOpenGraphImage({
    title: "Low-latency link",
    description: "Carry control and machine response together.",
    steps: ["Check link quality", "Run the session", "Follow loss procedure"],
  });
}
