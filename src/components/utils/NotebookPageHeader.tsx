import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  title: string;
  description: string;
  variant?: "yellow" | "blue" | "green";
  children?: ReactNode;
}

export default function NotebookPageHeader({
  title,
  description,
  variant = "yellow",
  children,
}: Props) {
  return (
    <section
      className={cn(
        "page-sticky-note",
        variant === "blue" && "page-sticky-note-blue",
        variant === "green" && "page-sticky-note-green"
      )}
    >

      <div className="max-w-3xl mx-auto text-center space-y-4">

        <h1 className="font-architect text-3xl sm:text-4xl md:text-5xl">

          <span className="sketch-underline">
            {title}
          </span>

        </h1>

        <p className="font-handwriting text-xl md:text-2xl leading-relaxed">
          {description}
        </p>

        {children && (
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {children}
          </div>
        )}

      </div>

    </section>
  );
}