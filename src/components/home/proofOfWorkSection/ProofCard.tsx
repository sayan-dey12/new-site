import type { LucideIcon } from "lucide-react";

interface ProofCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function ProofCard({
  title,
  description,
  icon: Icon,
}: ProofCardProps) {
  return (
    <div className="notebook-card h-full p-6">

      {/* Icon */}
      <div
        className="
          w-12 h-12
          pencil-badge
          bg-ink/10
          flex items-center justify-center
          mb-4
        "
      >
        <Icon className="w-6 h-6 text-ink" />
      </div>

      {/* Title */}
      <h3 className="font-architect text-xl text-foreground">
        {title}
      </h3>

      {/* Description */}
      <p className="font-patrick-hand text-lg leading-relaxed text-muted-foreground mt-2">
        {description}
      </p>

    </div>
  );
}