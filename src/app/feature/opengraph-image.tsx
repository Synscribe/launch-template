import {
  createFeatureOpenGraphImage,
  featureOpenGraphContentType,
  featureOpenGraphSize,
} from "@/app/feature/_components/feature-opengraph-image";

export const alt =
  "RemoteOperative excavator teleoperation features from machine controls to operator feedback and fleet operation.";
export const size = featureOpenGraphSize;
export const contentType = featureOpenGraphContentType;

export default function OpenGraphImage() {
  return createFeatureOpenGraphImage({
    title: "Excavator teleoperation features",
    description: "See how the complete remote operating system works.",
    steps: ["Fit the excavator", "Connect the operator", "Run the work"],
  });
}
