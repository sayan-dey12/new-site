import type { Project } from "@/types/project";
import Image from "next/image";

export default function ProjectCoverExpert({
  project,
}: {
  project: Project;
}) {
  return (
    <>

      {project.coverImage && (
        <div
          className="
            relative
            w-full
            aspect-video
            rounded-lg
            overflow-hidden
            bg-muted/30
            mb-8
          "
        >
          <Image
            src={project.coverImage}
            alt={project.title || "Project cover"}
            fill
            sizes="(max-width: 1023px) 100vw, (max-width: 1279px) 60vw, 760px"
            className="object-contain"
            priority
          />
        </div>
      )}

      {project.excerpt && (
        <p className="font-kalam-hand text-lg text-muted-foreground mb-8">
          {project.excerpt}
        </p>
      )}

    </>
  );
}