import NotebookPageHeader from "@/components/utils/NotebookPageHeader";
import LatestPreview from "./LatestPreview";
import type { BlogListItem } from "@/types/blog";

interface Props {
  latest?: BlogListItem;
}

export default function HeroBlogs({ latest }: Props) {
  return (
    <NotebookPageHeader
      title="Blogs"
      description="Tutorials, deep dives, and practical engineering content crafted for builders."
      variant="yellow"
    >
      {latest && <LatestPreview latest={latest} />}
    </NotebookPageHeader>
  );
}