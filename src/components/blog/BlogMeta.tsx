import { BlogType } from "@/types/blog"
// import Image from "next/image"
import ProtectedMetaAvatar from "./ProtectedMetaAvatar"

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

export default function BlogMeta({ blog }: { blog: BlogType }) {

  return (
    <div className="flex items-center justify-center flex-wrap gap-3 text-md text-muted-foreground mb-8">

      {blog.authorName && (
        <>
          <ProtectedMetaAvatar name={blog.authorName}/>

          <span className="font-medium font-architect text-foreground">
            {blog.authorName}
          </span>
        </>
      )}

      {blog.readingTime && (
        <>
          <span>•</span>
          <span className="font-mono">{blog.readingTime}</span>
        </>
      )}

      {blog.createdAt && (
        <>
          <span>•</span>
          <span className="font-mono">{formatDate(blog.createdAt)}</span>
        </>
      )}

      {blog.catagory && (
        <>
          {/* <span>•</span> */}
          <span className="font-handwriting px-2 py-0.5 bg-card border border-border rounded text-md">
            {blog.catagory}
          </span>
        </>
      )}

    </div>
  )
}