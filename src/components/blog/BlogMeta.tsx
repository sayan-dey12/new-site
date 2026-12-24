import { BlogType } from "@/types/blog"
// import Image from "next/image"
import ProtectedMetaAvatar from "./ProtectedMetaAvatar"

import {
  NotebookCategory,
} from "@/components/utils/NotebookMetadata";

import { CalendarDays, Clock } from "lucide-react";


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

export default function BlogMeta({
  blog,
}: {
  blog: BlogType;
}) {
  return (
    <div className="space-y-4 mb-8">

      {/* Category */}

      {blog.catagory && (
        <div className="flex justify-center">
          <NotebookCategory category={blog.catagory} />
        </div>
      )}

      {/* Author and Article Metadata */}

      <div className="flex items-center justify-center flex-wrap gap-x-5 gap-y-3">

        {blog.authorName && (
          <div className="flex items-center gap-2">

            <ProtectedMetaAvatar
              name={blog.authorName}
            />

            <span className="font-architect text-foreground">
              {blog.authorName}
            </span>

          </div>
        )}

        {blog.readingTime && (
          <span className="inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground">

            <Clock size={15} className="text-ink" />

            {blog.readingTime}

          </span>
        )}

        {blog.createdAt && (
          <span className="inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground">

            <CalendarDays
              size={15}
              className="text-ink"
            />

            {formatDate(blog.createdAt)}

          </span>
        )}

      </div>

    </div>
  );
}