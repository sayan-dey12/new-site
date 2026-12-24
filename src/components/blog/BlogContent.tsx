import type { BlogType } from "@/types/blog";

import Image from "next/image";
import BorderModern from "../utils/BorderModern";
import MarkdownContent from "@/components/markdown/MarkdownContent";

export default function BlogContent({
  blog,
}: {
  blog: BlogType;
}) {
  return (
    <div>

      {/* Blog Cover */}

      {blog.cover && (
        <div className="notebook-card p-2 mb-8">

          <div className="
            relative w-full aspect-video
            rounded-md overflow-hidden
            bg-muted/30
          ">

            <Image
              src={blog.cover}
              alt={blog.title || "Blog cover"}
              fill
              sizes="(max-width: 1023px) 100vw, (max-width: 1279px) 60vw, 760px"
              className="object-contain"
              priority
            />

          </div>

        </div>
      )}

      {/* Blog Introduction */}

      {blog.excerpt && (
        <p className="
          notebook-excerpt
          notebook-excerpt-blog
          font-kalam-hand
          text-lg md:text-xl
          leading-relaxed mb-8
        ">
          {blog.excerpt}
        </p>
      )}

      <BorderModern />

      {/* Article Content */}

      <MarkdownContent content={blog.content} />

    </div>
  );
}