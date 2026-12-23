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

      {blog.cover && (
        <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted/30 mb-8">

          <Image
            src={blog.cover}
            alt={blog.title || "Blog cover"}
            fill
            sizes="(max-width: 1023px) 100vw, (max-width: 1279px) 60vw, 760px"
            className="object-contain"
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

      <MarkdownContent content={blog.content} />

    </div>
  );
}