interface Props {
  category: string;
  items: string[];
}

export default function StackGroup({ category, items }: Props) {
  return (
    <div className="notebook-card p-5 space-y-4">

      <h3 className="font-architect text-xl text-foreground">
        {category}
      </h3>

      <div className="flex flex-wrap gap-2 font-mono">

        {items.map((tech) => (
          <span
            key={tech}
            className="
              px-3 py-1
              text-sm
              pencil-badge
              bg-muted
              text-muted-foreground
              hover:bg-accent
              hover:text-accent-foreground
              transition-colors duration-200
            "
          >
            {tech}
          </span>
        ))}

      </div>

    </div>
  );
}