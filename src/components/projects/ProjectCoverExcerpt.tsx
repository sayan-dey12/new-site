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
        <div className="notebook-card p-2 mb-8">

          <div className="
            relative w-full aspect-video
            rounded-md overflow-hidden
            bg-muted/30
          ">

            <Image
              src={project.coverImage}
              alt={project.title || "Project cover"}
              fill
              sizes="(max-width: 1023px) 100vw, (max-width: 1279px) 60vw, 760px"
              className="object-contain"
              priority
            />

          </div>

        </div>
      )}

      {project.excerpt && (
        <p className="
          notebook-excerpt
          notebook-excerpt-project
          font-kalam-hand
          text-lg md:text-xl
          leading-relaxed mb-8
        ">
          {project.excerpt}
        </p>
      )}

    </>
  );
}