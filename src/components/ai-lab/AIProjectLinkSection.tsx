import { AIElement } from "@/types/ai-lab"

import { Button } from "@/components/ui/button";

import {
  Github,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

export default function AIProjectLinksSection({ aiElement }: { aiElement: AIElement }) {

  if (!aiElement.github && !aiElement.demo &&!aiElement.blog) return null

  return (
    <div className="mt-10 flex flex-wrap gap-4">

      {aiElement.github && (
        <Button
          asChild
          variant="outline"
          className="notebook-button"
        >
          <a
            href={aiElement.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github />
            View Source
          </a>
        </Button>
      )}

      {aiElement.demo && (
        <Button
          asChild
          variant="default"
          className="notebook-button"
        >
          <a
            href={aiElement.demo}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo
            <ArrowUpRight />
          </a>
        </Button>
      )}

      {aiElement.blog && (
        <Button
          asChild
          variant="outline"
          className="notebook-button"
        >
          <a
            href={aiElement.blog}
            target="_blank"
            rel="noopener noreferrer"
          >
            <BookOpen />
            View Blog
          </a>
        </Button>
      )}

    </div>
  )
}