import Image from "next/image"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Github, ExternalLink } from "lucide-react"
import type { AIListItem } from "@/types/ai-lab"

import NotebookStatus from "@/components/utils/NotebookStatus";
import { NotebookCategory } from "@/components/utils/NotebookMetadata";

export default function ExperimentCard({
  aiElement,
}: {
  aiElement: AIListItem
}) {
  return (
    <Card className="notebook-card notebook-card-hover group h-full overflow-hidden cursor-pointer">

      {/* Image clickable */}

      <Link
        href={`/ai-lab/${aiElement.slug}`}
        className="relative h-44 w-full overflow-hidden block"
      >
        <Image
          src={aiElement.coverImage || "/images/fallback.png"}
          alt={aiElement.title}
          fill
          sizes="
            (max-width: 639px) 100vw,
            (max-width: 1023px) 50vw,
            (max-width: 1151px) 33vw,
            360px
          "
          className="object-cover rounded-2xl px-1 transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <CardHeader>

        <CardTitle className="font-architect flex items-center justify-between">

          {/* Title clickable */}

          <Link
            href={`/ai-lab/${aiElement.slug}`}
            className="hover:underline"
          >
            {aiElement.title}
          </Link>


        </CardTitle>

      </CardHeader>

      <CardContent className="space-y-4">

        <div className="flex items-center flex-wrap gap-2">

          <NotebookCategory
            category={aiElement.category}
          />

          <NotebookStatus
            status={aiElement.status}
          />

        </div>

        <p className="font-patrick-hand text-sm text-muted-foreground">
          {aiElement.excerpt}
        </p>

        <div className="font-mono flex flex-wrap gap-2">
          {aiElement.tech.map((t) => (
            <Badge key={t} variant="outline">
              {t}
            </Badge>
          ))}
        </div>

      </CardContent>

      <CardFooter className="flex gap-3">

        {aiElement.demo && (
          <Button size="sm" asChild className="font-mono">
            <Link
              href={aiElement.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Demo <ExternalLink size={16} />
            </Link>
          </Button>
        )}

        {aiElement.github && (
          <Button size="sm" variant="outline" asChild className="font-mono">
            <Link
              href={aiElement.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <Github size={16} />
            </Link>
          </Button>
        )}

      </CardFooter>

    </Card>
  )
}