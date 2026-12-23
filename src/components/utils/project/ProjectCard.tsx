import Image from "next/image"
import Link from "next/link"

import type { ProjectListItem } from "@/types/project";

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

// type ProjectCardProps = {
//   project: Project
// }

type ProjectCardProps = {
  project: ProjectListItem;
};


export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card
      className="
      group
      overflow-hidden
      transition
      duration-300
      hover:shadow-lg
      hover:-translate-y-1
      px-1.5
    "
    >

      {/* Image (clickable) */}

      <Link
        href={`/project/${project.slug}`}
        className="relative aspect-video w-full overflow-hidden block"
      >
        <Image
          src={project.coverImage || "/images/fallback.png"}
          alt={project.title}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="
            object-cover
            transition
            duration-300
            group-hover:scale-105
            rounded-2xl
          "
        />
      </Link>

      {/* Content */}

      <CardHeader>

        <div className="flex gap-2 flex-wrap mb-2">

          <Badge variant="secondary" className="font-mono">
            {project.category}
          </Badge>

          <Badge variant="outline" className="font-mono">
            {project.status}
          </Badge>

        </div>

        {/* Title clickable */}

        <Link href={`/project/${project.slug}`}>
          <CardTitle className="text-lg hover:underline font-architect">
            {project.title}
          </CardTitle>
        </Link>

        <CardDescription className="text-md font-patrick-hand">
          {project.excerpt}
        </CardDescription>

      </CardHeader>

      {/* Tags */}

      <CardContent className="flex flex-wrap gap-2">

        {project.tags.map((tag) => (
          <Badge key={tag} variant="secondary" className="font-mono">
            {tag}
          </Badge>
        ))}

      </CardContent>

      {/* External Links */}

      <CardFooter className="flex gap-3">

        {project.github && (
          <Button asChild variant="outline" size="sm" className="font-mono">
            <Link
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4 mr-2" />
              GitHub
            </Link>
          </Button>
        )}

        {project.demo && (
          <Button asChild size="sm" className="font-mono">
            <Link
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Demo
            </Link>
          </Button>
        )}

      </CardFooter>

    </Card>
  )
}