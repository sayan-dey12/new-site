import Image from "next/image"
import Link from "next/link"

import type { AIListItem } from "@/types/ai-lab"

import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

import { Github, ExternalLink } from "lucide-react"

import NotebookStatus from "@/components/utils/NotebookStatus";

type FeaturedProjectCardProps = {
  aiElement: AIListItem
}

export default function FeaturedAIProjectCard({
  aiElement,
}: FeaturedProjectCardProps) {
  return (
    <Card
      className="notebook-card notebook-card-hover group h-full overflow-hidden cursor-pointer"
    >
      <div className="grid md:grid-cols-2">

        {/* Image clickable */}

        <Link
          href={`/ai-lab/${aiElement.slug}`}
          className="relative w-full aspect-video md:aspect-auto md:h-full block"
        >
          <Image
            src={aiElement.coverImage || "/fallback.png"}
            alt={aiElement.title}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1151px) 50vw, 560px"
            className="object-cover rounded-2xl"
          />
        </Link>

        {/* Content */}

        <div className="flex flex-col justify-between p-6">

          <div>

            <CardHeader className="p-0">

              {/* Category + Status */}

              <div className="flex gap-2 mb-3 flex-wrap">

                <div className="flex items-center flex-wrap gap-3">

                  <Badge variant="secondary" className="font-mono">
                    {aiElement.category}
                  </Badge>

                  <NotebookStatus status={aiElement.status} />

                </div>

              </div>

              {/* Title clickable */}

              <Link href={`/ai-lab/${aiElement.slug}`}>
                <CardTitle className="text-2xl font-architect hover:underline">
                  {aiElement.title}
                </CardTitle>
              </Link>

              <CardDescription className="mt-3 text-md font-patrick-hand">
                {aiElement.excerpt}
              </CardDescription>

            </CardHeader>

            {/* Highlight */}

            {aiElement.blog && (
              <Link href={aiElement.blog} className="text-sm text-muted-foreground font-sans mt-4">
                 <p>Blog Link</p>
              </Link>
            )}

            {/* Tags */}

            <CardContent className="p-0 mt-5 flex flex-wrap gap-2">

              {aiElement.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="font-mono">
                  {tag}
                </Badge>
              ))}

            </CardContent>

          </div>

          {/* External Links */}

          <CardFooter className="p-0 mt-6 flex gap-3">

            {aiElement.github && (
              <Button asChild variant="outline" size="sm">
                <Link
                  href={aiElement.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-2 h-4 w-4 font-sans" />
                  GitHub
                </Link>
              </Button>
            )}

            {aiElement.demo && (
              <Button asChild size="sm">
                <Link
                  href={aiElement.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="mr-2 h-4 w-4 font-sans" />
                  Live Demo
                </Link>
              </Button>
            )}

          </CardFooter>

        </div>

      </div>
    </Card>
  )
}