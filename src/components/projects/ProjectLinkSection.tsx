import { Project } from "@/types/project"

import { Button } from "@/components/ui/button";

import {
  Github,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

export default function ProjectLinksSection({ project }: { project: Project }) {

  if (!project.github && !project.demo &&!project.highlight) return null

  return (
    <div className="mt-10 flex flex-wrap gap-4">

      {project.github && (
        <Button
          asChild
          variant="outline"
          className="notebook-button"
        >
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github />
            View Source
          </a>
        </Button>
      )}

      {project.demo && (
        <Button
          asChild
          variant="default"
          className="notebook-button"
        >
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo
            <ArrowUpRight />
          </a>
        </Button>
      )}

      {project.highlight && (
        <Button
          asChild
          variant="outline"
          className="notebook-button"
        >
          <a
            href={project.highlight}
            target="_blank"
            rel="noopener noreferrer"
          >
            <BookOpen />
            View Blog About It
          </a>
        </Button>
      )}

    </div>
  )
}