import type { BlogType } from "@/types/blog";

import BlogViews from "./BlogViews";

type Props = {
  blog: BlogType;
  trackViews?: boolean;
};

export default function BlogTags({
  blog,
  trackViews = true,
}: Props) {

  return (
    <div className="flex items-center justify-between mt-12 gap-4">

      {/* Tags */}

      <div className="flex flex-wrap gap-2">

        {blog.tags?.map((tag) => (

          <span
            key={tag}
            className="font-mono px-3 py-1 border border-border bg-card rounded-full text-md"
          >
            #{tag}
          </span>

        ))}

      </div>

      {/* Views */}

      <BlogViews
        key={blog.slug}
        slug={blog.slug}
        initialViews={blog.views ?? 0}
        trackViews={trackViews}
      />

    </div>
  );
}