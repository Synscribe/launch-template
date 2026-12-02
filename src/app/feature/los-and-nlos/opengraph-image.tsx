import {
  createFeatureOpenGraphImage,
  featureOpenGraphContentType,
  featureOpenGraphSize,
} from "@/app/feature/_components/feature-opengraph-image";

export const alt =
  "Line-of-sight and non-line-of-sight operator locations connected to an excavator.";
export const size = featureOpenGraphSize;
export const contentType = featureOpenGraphContentType;

export default function OpenGraphImage() {
  return createFeatureOpenGraphImage({
    title: "LOS and NLOS operation",
    description: "Place the operator where the job makes sense.",
    steps: [
      "Choose the location",
      "Verify the network",
      "Approve the operation",
    ],
  });
}
