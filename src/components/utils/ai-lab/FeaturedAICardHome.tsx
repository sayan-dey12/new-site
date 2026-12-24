import type { AIListItem } from "@/types/ai-lab";

import FeaturedNotebookCard from
  "@/components/utils/FeaturedNotebookCard";

type Props = {
  aiElement: AIListItem;
};

export default function FeaturedAIProjectCard({
  aiElement,
}: Props) {

  const displayTags =
    aiElement.tech?.length > 0
      ? aiElement.tech
      : aiElement.tags ?? [];

  return (
    <FeaturedNotebookCard
      title={aiElement.title}
      excerpt={aiElement.excerpt}
      coverImage={aiElement.coverImage}

      href={`/ai-lab/${aiElement.slug}`}

      category={aiElement.category}
      status={aiElement.status}

      tags={displayTags}

      github={aiElement.github}
      demo={aiElement.demo}

      blog={aiElement.blog}
    />
  );
}