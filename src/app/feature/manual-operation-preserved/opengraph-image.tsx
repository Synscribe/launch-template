import {
  createFeatureOpenGraphImage,
  featureOpenGraphContentType,
  featureOpenGraphSize,
} from "@/app/feature/_components/feature-opengraph-image";

export const alt =
  "Manual excavator operation preserved alongside a remote operator station.";
export const size = featureOpenGraphSize;
export const contentType = featureOpenGraphContentType;

export default function OpenGraphImage() {
  return createFeatureOpenGraphImage({
    title: "Manual operation preserved",
    description: "Keep the original cab controls available.",
    steps: ["Remote operation", "Clear handoff", "Local cab operation"],
  });
}
