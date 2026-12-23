import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeHighlight from "rehype-highlight"
import "highlight.js/styles/github-dark.css"
import { Project } from "@/types/project"
import Image from "next/image"
import type { ComponentPropsWithoutRef } from "react"
import rehypeSlug from "rehype-slug"

import { markdownTypography } from "@/lib/typography"

export default function ProjectContent({ project }: { project: Project }) {
  return (
    <div
      className={`${markdownTypography} + mt-2`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight, rehypeSlug]}
        components={{
          pre({ children }) {
            return (
              <pre className="bg-zinc-900 text-white rounded-lg p-4 mt-6 overflow-x-auto">
                {children}
              </pre>
            )
          },

          code({ children, className, ...props }: ComponentPropsWithoutRef<"code">) {
            const isInline = !className

            if (isInline) {
              return (
                <code className="bg-zinc-800 px-1 py-0.5 rounded text-sm">
                  {children}
                </code>
              )
            }

            return <code className={className} {...props}>{children}</code>
          },

          img({ src = "", alt = "" }) {
            if (typeof src !== "string") return null

            return (
              <div className="relative w-full h-64 sm:h-80 my-4">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="rounded-lg object-contain"
                />
              </div>
            )
          },

          a({ href = "", children }) {
            const isInternalAnchor = href.startsWith("#")

            return (
              <a
                href={href}
                target={isInternalAnchor ? undefined : "_blank"}
                rel={isInternalAnchor ? undefined : "noopener noreferrer"}
                className="text-blue-500 underline"
              >
                {children}
              </a>
            )
          }
        }}
      >
        {project.description}
      </ReactMarkdown>
    </div>
  )
}