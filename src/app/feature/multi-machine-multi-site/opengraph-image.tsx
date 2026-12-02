import {
  createFeatureOpenGraphImage,
  featureOpenGraphContentType,
  featureOpenGraphSize,
} from "@/app/feature/_components/feature-opengraph-image";

export const alt =
  "One remote operator station switching between excavators at different work sites.";
export const size = featureOpenGraphSize;
export const contentType = featureOpenGraphContentType;

export default function OpenGraphImage() {
  return createFeatureOpenGraphImage({
    title: "Multi-machine, multi-site",
    description: "Switch between fitted excavators and sites.",
    steps: ["Select a machine", "Complete the task", "Switch sites"],
  });
}
