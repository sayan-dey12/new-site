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
      description="Engineering notes, technical deep dives, and discoveries from my work in software development, AI engineering, and system design."
      variant="yellow"
    >
      {latest && <LatestPreview latest={latest} />}
    </NotebookPageHeader>
  );
}