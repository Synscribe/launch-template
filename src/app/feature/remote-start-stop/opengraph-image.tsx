import {
  createFeatureOpenGraphImage,
  featureOpenGraphContentType,
  featureOpenGraphSize,
} from "@/app/feature/_components/feature-opengraph-image";

export const alt =
  "Remote start and stop controls connecting an operator station to an excavator.";
export const size = featureOpenGraphSize;
export const contentType = featureOpenGraphContentType;

export default function OpenGraphImage() {
  return createFeatureOpenGraphImage({
    title: "Remote start and stop",
    description: "Begin and end a prepared session remotely.",
    steps: ["Check readiness", "Operate remotely", "Stop from the station"],
  });
}
