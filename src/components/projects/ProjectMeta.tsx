import { Project } from "@/types/project"

import NotebookStatus from "@/components/utils/NotebookStatus";

import {
  NotebookCategory,
  NotebookTags,
} from "@/components/utils/NotebookMetadata";

import { CalendarDays } from "lucide-react";


function formatDate(date: Date | string) {
  const d = new Date(date)

  const day = d.getDate()
  const suffix =
    day % 10 === 1 && day !== 11 ? "st" :
    day % 10 === 2 && day !== 12 ? "nd" :
    day % 10 === 3 && day !== 13 ? "rd" :
    "th"

  const month = d.toLocaleString("default", { month: "short" })
  const year = d.getFullYear()

  return `${day}${suffix} ${month}, ${year}`
}

export default function ProjectMeta({
  project,
}: {
  project: Project;
}) {
  return (
    <div className="space-y-4 mb-8">

      {/* Category and Status */}

      <div className="flex flex-wrap items-center justify-center gap-3">

        {project.category && (
          <NotebookCategory category={project.category} />
        )}

        {project.status && (
          <NotebookStatus status={project.status} />
        )}

      </div>

      {/* Creation Date */}

      {project.createdAt && (
        <div className="flex items-center justify-center gap-2 font-mono text-sm text-muted-foreground">

          <CalendarDays
            size={15}
            className="text-ink"
            aria-hidden="true"
          />

          {formatDate(project.createdAt)}

        </div>
      )}

      {/* Project Tags */}

      <NotebookTags tags={project.tags} />

    </div>
  );
}