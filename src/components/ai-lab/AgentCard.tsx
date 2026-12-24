import Image from "next/image"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Bot } from "lucide-react"
import type { AIListItem } from "@/types/ai-lab"

import NotebookStatus from "@/components/utils/NotebookStatus";
import { NotebookCategory } from "@/components/utils/NotebookMetadata";

export default function AgentCard({
  aiElement,
}: {
  aiElement: AIListItem
}) {
  return (
    <Link href={`/ai-lab/${aiElement.slug}`} className="block h-full">

      <Card className="notebook-card notebook-card-hover group h-full overflow-hidden cursor-pointer">

        {/* Cover Image */}

        <div className="relative h-44 w-full overflow-hidden">

          <Image
            src={aiElement.coverImage || "/images/fallback.png"}
            alt={aiElement.title}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1151px) 33vw, 360px"
            className="object-cover rounded-2xl px-1 transition-transform duration-300 group-hover:scale-105"
          />

        </div>

        {/* Agent Title */}

        <CardHeader className="flex flex-row items-center gap-3">

          <div className="p-2 rounded-md bg-secondary">
            <Bot size={20} />
          </div>

          <CardTitle className="font-architect hover:underline">
            {aiElement.title}
          </CardTitle>

        </CardHeader>

        {/* Description and Tech Stack */}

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

      </Card>

    </Link>
  )
}