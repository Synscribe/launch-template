import {
  createFeatureOpenGraphImage,
  featureOpenGraphContentType,
  featureOpenGraphSize,
} from "@/app/feature/_components/feature-opengraph-image";

export const alt =
  "Mechanical actuation for excavator teleoperation, showing a remote joystick connected to a clamp-on actuator and the machine's own joystick.";
export const size = featureOpenGraphSize;
export const contentType = featureOpenGraphContentType;

export default function OpenGraphImage() {
  return createFeatureOpenGraphImage({
    title: "Mechanical actuation",
    description: "Move the machine's own joysticks and pedals.",
    steps: ["Remote joystick", "Clamp-on actuator", "Machine joystick"],
  });
}
