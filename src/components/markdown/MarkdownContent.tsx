import "server-only";

import Image from "next/image";
import ReactMarkdown from "react-markdown";

import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";

import "highlight.js/styles/github-dark.css";

import { markdownTypography } from "@/lib/typography";

function imageSource(src: string) {
  if (src.startsWith("/") && !src.startsWith("//")) {
    return {
      src,
      unoptimized: false,
    };
  }

  try {
    const url = new URL(src);

    if (url.protocol !== "https:") {
      return null;
    }

    return {
      src: url.href,
      unoptimized: ![
        "res.cloudinary.com",
        "images.pexels.com",
      ].includes(url.hostname),
    };
  } catch {
    return null;
  }
}

export default function MarkdownContent({
  content,
}: {
  content: string;
}) {
  return (
    <div
      className={`
        ${markdownTypography}
        mt-2

        prose-pre:bg-zinc-900
        prose-pre:text-zinc-100

        [&_:not(pre)>code]:bg-zinc-800
        [&_:not(pre)>code]:text-zinc-100
        [&_:not(pre)>code]:rounded
        [&_:not(pre)>code]:px-1.5
        [&_:not(pre)>code]:py-0.5
        [&_:not(pre)>code]:text-[0.875em]
      `}
    >
      <ReactMarkdown
        skipHtml
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          rehypeSlug,
          [rehypeHighlight, { detect: false }],
        ]}
        components={{
          table({ children }) {
            return (
              <div className="my-6 w-full max-w-full overflow-x-auto rounded-lg border border-muted-foreground/40">

                <table
                  className="
                    my-0
                    min-w-full
                    border-collapse
                    bg-card
                    font-patrick-hand

                    [&_thead]:bg-secondary

                    [&_th]:border
                    [&_th]:border-muted-foreground/40
                    [&_th]:px-4
                    [&_th]:py-3
                    [&_th]:font-architect
                    [&_th]:text-foreground

                    [&_td]:border
                    [&_td]:border-muted-foreground/40
                    [&_td]:px-4
                    [&_td]:py-3

                    [&_tbody_tr:hover]:bg-muted/50
                  "
                >
                  {children}
                </table>

              </div>
            );
          },

          pre({ children }) {
            return (
              <pre className="rounded-lg p-4 mt-4 overflow-x-auto">
                {children}
              </pre>
            );
          },

          img({ src, alt }) {
            if (typeof src !== "string") return null;

            const image = imageSource(src);

            if (!image) return null;

            return (
              <span className="relative block w-full h-64 sm:h-80 my-4">
                <Image
                  {...image}
                  alt={alt ?? ""}
                  fill
                  sizes="(max-width: 1023px) 100vw, (max-width: 1279px) 60vw, 760px"
                  className="rounded-lg object-contain"
                />
              </span>
            );
          },

          a({ href, children }) {
            const external = /^https?:\/\//i.test(
              href ?? ""
            );

            return (
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={
                  external
                    ? "noopener noreferrer"
                    : undefined
                }
                className="underline"
              >
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}