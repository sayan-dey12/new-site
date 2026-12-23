import type { Project } from "@/types/project";
import MediaGallery from "@/components/utils/MediaGallery";

export default function ProjectMediaSection({
  project,
}: {
  project: Project;
}) {
  if (!project.images?.length && !project.video) {
    return null;
  }

  return (
    <MediaGallery
      title={project.title}
      images={project.images ?? []}
      video={project.video}
    />
  );
}