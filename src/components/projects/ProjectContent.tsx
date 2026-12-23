import type { Project } from "@/types/project";
import MarkdownContent from "@/components/markdown/MarkdownContent";

export default function ProjectContent({
  project,
}: {
  project: Project;
}) {
  return (
    <MarkdownContent content={project.description} />
  );
}