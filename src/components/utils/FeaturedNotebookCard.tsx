import Image from "next/image";
import Link from "next/link";

import {
  Github,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import NotebookStatus from "@/components/utils/NotebookStatus";
import { NotebookCategory } from "@/components/utils/NotebookMetadata";

import type { ProjectStatus } from "@/types/project";
import type { AIElementStatus } from "@/types/ai-lab";

type Props = {
  title: string;
  excerpt: string;
  coverImage?: string;

  href: string;

  category: string;
  status: ProjectStatus | AIElementStatus;

  tags: string[];

  github?: string;
  demo?: string;

  highlight?: string;
  blog?: string;
};

const MAX_VISIBLE_TAGS = 6;

export default function FeaturedNotebookCard({
  title,
  excerpt,
  coverImage,
  href,
  category,
  status,
  tags,
  github,
  demo,
  highlight,
  blog,
}: Props) {

  const visibleTags = tags.slice(
    0,
    MAX_VISIBLE_TAGS
  );

  const remainingTags =
    tags.length - visibleTags.length;

  return (
    <Card className="
      notebook-card notebook-card-hover
      group w-full min-w-0
      overflow-hidden
      p-3 sm:p-4
    ">

      <div className="
        grid grid-cols-1
        md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]
        items-center
        gap-4 md:gap-6
        flex-1
      ">

        {/* ================= COVER IMAGE ================= */}

        <Link
          href={href}
          aria-label={`View ${title}`}
          className="
            relative block
            w-full min-w-0
            aspect-video
            overflow-hidden
            rounded-md
            border border-pencil/40
            bg-muted/40
            focus-visible:ring-2
            focus-visible:ring-ring
          "
        >

          <Image
            src={
              coverImage ||
              "/images/fallback.png"
            }
            alt={title}
            fill
            sizes="
              (max-width: 767px) calc(100vw - 64px),
              (max-width: 1151px) 40vw,
              460px
            "
            className="
              object-contain
              motion-safe:transition-transform
              motion-safe:duration-300
              motion-safe:group-hover:scale-[1.02]
            "
          />

        </Link>

        {/* ================= CONTENT ================= */}

        <div className="
          min-w-0
          flex flex-col justify-center
          gap-4
          p-2 md:p-3
        ">

          {/* Category and status */}

          <div className="
            flex items-center
            flex-wrap gap-2
          ">

            <NotebookCategory
              category={category}
            />

            <NotebookStatus
              status={status}
            />

          </div>

          {/* Title */}

          <Link
            href={href}
            className="
              hover:text-ink
              transition-colors
            "
          >

            <h3 className="
              font-architect
              text-xl sm:text-2xl
              md:text-3xl
              leading-tight
              wrap-break-word
            ">
              {title}
            </h3>

          </Link>

          {/* Excerpt */}

          <p className="
            font-patrick-hand
            text-base md:text-lg
            leading-relaxed
            text-muted-foreground
            wrap-break-word
          ">
            {excerpt}
          </p>

          {/* Project highlight */}

          {highlight && (
            <p className="
              font-kalam-hand
              text-base text-ink-gold
              wrap-break-word
            ">
              {highlight}
            </p>
          )}

          {/* Related blog */}

          {blog && (
            <Link
              href={blog}
              className="
                font-handwriting
                text-lg text-ink
                hover:underline
              "
            >
              Read related article
            </Link>
          )}

          {/* ================= TAGS ================= */}

          {visibleTags.length > 0 && (

            <div className="
              flex flex-wrap gap-2
            ">

              {visibleTags.map((tag) => (

                <span
                  key={tag}
                  className="
                    pencil-badge
                    bg-secondary
                    text-secondary-foreground
                    font-mono text-xs
                    px-2.5 py-1
                    max-w-full
                    wrap-break-word
                  "
                >
                  {tag}
                </span>

              ))}

              {remainingTags > 0 && (
                <Link
                  href={href}
                  className="
                    pencil-badge
                    px-2.5 py-1
                    text-xs font-mono
                    bg-accent
                    text-accent-foreground
                    hover:underline
                  "
                >
                  +{remainingTags} more
                </Link>
              )}

            </div>

          )}

          {/* ================= ACTIONS ================= */}

          <div className="
            flex items-center
            flex-wrap gap-3
            pt-2
          ">

            <Button
              asChild
              size="sm"
              className="notebook-button"
            >
              <Link href={href}>
                View Details
                <ArrowUpRight size={16} />
              </Link>
            </Button>

            {github && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="notebook-button"
              >
                <Link
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={16} />
                  GitHub
                </Link>
              </Button>
            )}

            {demo && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="notebook-button"
              >
                <Link
                  href={demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </Link>
              </Button>
            )}

          </div>

        </div>

      </div>

    </Card>
  );
}