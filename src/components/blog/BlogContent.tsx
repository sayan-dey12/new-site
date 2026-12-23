import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeRaw from "rehype-raw"
import rehypeHighlight from "rehype-highlight"
import rehypeSlug from "rehype-slug"

import { BlogType } from "@/types/blog"
import Image from "next/image"
import BorderModern from "../utils/BorderModern"

export default function BlogContent({ blog }: { blog: BlogType }) {
  return (
    <div>

      {blog.cover && (
        <div className="relative w-full h-56 sm:h-72 md:h-96 lg:h-100 mb-8">
          <Image
            src={blog.cover}
            alt={blog.title || "Blog cover"}
            fill
            className="rounded-xl object-cover"
            priority
          />
        </div>
      )}

      {blog.excerpt && (
        <p className="font-kalam-hand text-lg md:text-xl leading-relaxed text-muted-foreground mb-8">
          {blog.excerpt}
        </p>
      )}

      <BorderModern />

      <div className="
        prose
        dark:prose-invert
        max-w-none
        font-patrick-hand
        text-lg
        prose-headings:font-architect
        prose-headings:font-normal
        prose-p:leading-relaxed
        prose-blockquote:font-kalam-hand
        prose-code:font-mono
        prose-pre:font-mono
        prose-table:font-patrick-hand
        prose-code:before:content-none
        prose-code:after:content-none
      ">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[
            rehypeRaw,
            rehypeSlug,
            [rehypeHighlight, { detect: false }]
          ]}
          components={{
            table({ children }) {
              return (
                <div className="w-full overflow-x-auto">
                  <table className="min-w-max">
                    {children}
                  </table>
                </div>
              )
            },

            pre({ children }) {
              return (
                <pre className="font-mono rounded-lg p-4 m-2 mt-4 overflow-x-auto text-white bg-zinc-900">
                  {children}
                </pre>
              )
            },

            code({ className, children, node, ...props }) {
              const isBlock =
                className?.includes("hljs") ||
                className?.includes("language-")

              if (isBlock) {
                return (
                  <code
                    className={`font-mono ${className ?? ""}`}
                    {...props}
                  >
                    {children}
                  </code>
                )
              }

              return (
                <code
                  className="font-mono text-[0.875em] bg-zinc-900 text-zinc-100 px-1.5 py-0.5 rounded"
                  {...props}
                >
                  {children}
                </code>
              )
            },
          }}
        >
          {blog.content}
        </ReactMarkdown>
      </div>
    </div>
  )
}