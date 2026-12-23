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
              <div className="w-full overflow-x-auto">
                <table className="min-w-full">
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