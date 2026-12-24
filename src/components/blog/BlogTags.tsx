import type { BlogType } from "@/types/blog";

import BlogViews from "./BlogViews";
import { NotebookTags } from "@/components/utils/NotebookMetadata";

type Props = {
  blog: BlogType;
  trackViews?: boolean;
};

export default function BlogTags({
  blog,
  trackViews = true,
}: Props) {
  return (
    <div className="
      flex flex-wrap items-center
      justify-between
      gap-4 mt-12 pt-5
      border-t border-pencil
    ">

      <NotebookTags tags={blog.tags} />

      <BlogViews
        key={blog.slug}
        slug={blog.slug}
        initialViews={blog.views ?? 0}
        trackViews={trackViews}
      />

    </div>
  );
}