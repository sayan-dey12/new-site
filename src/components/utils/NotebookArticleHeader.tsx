import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

interface Props {
  title: string;
  backHref: string;
  backLabel: string;
  children?: ReactNode;
}

export default function NotebookArticleHeader({
  title,
  backHref,
  backLabel,
  children,
}: Props) {
  return (
    <header className="space-y-5">

      {/* Back Navigation */}

      <Link
        href={backHref}
        className="
          inline-flex items-center gap-2
          font-patrick-hand text-lg
          text-ink hover:underline
        "
      >
        <ArrowLeft size={17} />

        {backLabel}
      </Link>

      {/* Article Title */}

      <h1 className="
        font-architect text-3xl md:text-4xl
        leading-tight
        text-center text-foreground
        wrap-break-word
      ">
        <span className="sketch-underline">
          {title}
        </span>
      </h1>

      {/* Metadata */}

      {children}

    </header>
  );
}