import type { ProjectListItem } from "@/types/project";

import FeaturedNotebookCard from
  "@/components/utils/FeaturedNotebookCard";

type Props = {
  project: ProjectListItem;
};

export default function FeaturedProjectCard({
  project,
}: Props) {

  return (
    <FeaturedNotebookCard
      title={project.title}
      excerpt={project.excerpt}
      coverImage={project.coverImage}

      href={`/project/${project.slug}`}

      category={project.category}
      status={project.status}

      tags={project.tags ?? []}

      github={project.github}
      demo={project.demo}

      highlight={project.highlight}
    />
  );
}