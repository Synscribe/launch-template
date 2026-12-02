import { ProjectVisual } from "@/components/visuals/project-visual";
import type { VisualId } from "@/lib/visuals";

/** Places a feature's visual on a use-case page. The visual itself comes from the shared resolver. */
export function UseCaseVisual({ id }: { id: VisualId }) {
  return <ProjectVisual id={id} />;
}
