import {
  createFeatureOpenGraphImage,
  featureOpenGraphContentType,
  featureOpenGraphSize,
} from "@/app/feature/_components/feature-opengraph-image";

export const alt =
  "Engine audio streaming from an excavator to a remote operator station.";
export const size = featureOpenGraphSize;
export const contentType = featureOpenGraphContentType;

export default function OpenGraphImage() {
  return createFeatureOpenGraphImage({
    title: "Engine audio",
    description: "Hear machine load and track response.",
    steps: ["Excavator sound", "Remote link", "Operator station"],
  });
}
