const categoryLabels: Record<string, string> = {
  fullstack: "Full Stack",
  frontend: "Frontend",
  backend: "Backend",
  ai: "Artificial Intelligence",
  devops: "DevOps",
  systems: "Systems",
  others: "Others",

  agent: "AI Agent",
  experiment: "AI Experiment",
  tool: "AI Tool",
  research: "Research",
};

export function NotebookCategory({
  category,
}: {
  category: string;
}) {
  const label =
    categoryLabels[category.toLowerCase()] ??
    category.replace(/[-_]/g, " ");

  return (
    <span
      className="
        pencil-badge
        inline-flex items-center
        px-3 py-1
        font-mono text-xs sm:text-sm
        bg-accent text-accent-foreground
      "
    >
      {label}
    </span>
  );
}

export function NotebookTags({
  tags,
  prefix = "#",
}: {
  tags?: string[];
  prefix?: string;
}) {
  if (!tags?.length) return null;

  return (
    <div className="flex flex-wrap justify-center gap-2">

      {tags.map((tag) => (
        <span
          key={tag}
          className="
            pencil-badge
            font-mono text-xs sm:text-sm
            px-3 py-1
            bg-card text-muted-foreground
            break-all
          "
        >
          {prefix}{tag}
        </span>
      ))}

    </div>
  );
}