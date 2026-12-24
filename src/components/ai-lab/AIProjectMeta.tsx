import { AIElement } from "@/types/ai-lab"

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

export default function AIProjectMeta({
  AIElement,
}: {
  AIElement: AIElement;
}) {
  return (
    <div className="space-y-4 mb-8">

      {/* Category and Status */}

      <div className="flex items-center justify-center flex-wrap gap-3">

        {AIElement.category && (
          <NotebookCategory
            category={AIElement.category}
          />
        )}

        {AIElement.status && (
          <NotebookStatus
            status={AIElement.status}
          />
        )}

      </div>

      {/* Date */}

      {AIElement.createdAt && (
        <div className="font-mono text-sm text-muted-foreground flex items-center justify-center gap-2">

          <CalendarDays
            size={15}
            className="text-ink"
            aria-hidden="true"
          />

          {formatDate(AIElement.createdAt)}

        </div>
      )}

      {/* Technology Stack */}

      {Boolean(AIElement.tech?.length) && (
        <NotebookTags
          tags={AIElement.tech}
          prefix=""
        />
      )}

      {/* Tags */}

      <NotebookTags tags={AIElement.tags} />

    </div>
  );
}