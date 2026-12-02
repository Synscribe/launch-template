import {
  createFeatureOpenGraphImage,
  featureOpenGraphContentType,
  featureOpenGraphSize,
} from "@/app/feature/_components/feature-opengraph-image";

export const alt =
  "Two-hour excavator retrofit installation with actuators, cameras and sensors fitted on site.";
export const size = featureOpenGraphSize;
export const contentType = featureOpenGraphContentType;

export default function OpenGraphImage() {
  return createFeatureOpenGraphImage({
    title: "Two-hour install",
    description: "Fit the retrofit on the job site.",
    steps: ["Confirm the machine", "Fit the hardware", "Check operation"],
  });
}
