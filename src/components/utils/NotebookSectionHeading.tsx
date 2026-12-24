import { cn } from "@/lib/utils";

export type HeadingVariant =
  | "underline"
  | "yellow"
  | "blue"
  | "green";

interface Props {
  title: string;
  variant?: HeadingVariant;
  className?: string;
}

export default function NotebookSectionHeading({
  title,
  variant = "underline",
  className,
}: Props) {
  return (
    <h2
      className={cn(
        "font-architect text-2xl sm:text-3xl text-foreground",
        className
      )}
    >

      <span
        className={cn(
          variant === "underline"
            ? "sketch-underline"
            : "section-note",

          variant === "blue" && "section-note-blue",

          variant === "green" && "section-note-green"
        )}
      >
        {title}
      </span>

    </h2>
  );
}