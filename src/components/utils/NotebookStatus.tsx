import {
  Check,
  Pencil,
  Lightbulb,
  Archive,
  type LucideIcon,
} from "lucide-react";

type Status =
  | "completed"
  | "in-progress"
  | "planned"
  | "idea"
  | "building"
  | "archived";

const statusConfig: Record<
  Status,
  {
    label: string;
    color: string;
    icon: LucideIcon;
  }
> = {
  completed: {
    label: "Completed",
    color: "text-ink-green",
    icon: Check,
  },

  "in-progress": {
    label: "In progress...",
    color: "text-ink-gold",
    icon: Pencil,
  },

  building: {
    label: "Building...",
    color: "text-ink-gold",
    icon: Pencil,
  },

  planned: {
    label: "Planned",
    color: "text-ink",
    icon: Lightbulb,
  },

  idea: {
    label: "Idea",
    color: "text-ink",
    icon: Lightbulb,
  },

  archived: {
    label: "Archived",
    color: "text-muted-foreground",
    icon: Archive,
  },
};

export default function NotebookStatus({
  status,
}: {
  status: Status;
}) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-kalam-hand text-sm ${config.color}`}
    >
      <Icon size={15} aria-hidden="true" />
      {config.label}
    </span>
  );
}