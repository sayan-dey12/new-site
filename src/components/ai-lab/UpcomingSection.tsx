import Link from "next/link";
import { Lightbulb, ArrowUpRight } from "lucide-react";
import type { AIIdeaItem } from "@/types/ai-lab";

export default function UpcomingSection({
  aiElement,
}: {
  aiElement: AIIdeaItem[];
}) {
  if (aiElement.length === 0) return null;
  return (
    <section className="space-y-10">

      {/* Section Heading */}

      <div className="text-center space-y-3">

        <h2 className="font-architect text-3xl">
          <span className="sketch-underline">
            Research Notebook
          </span>
        </h2>

        <p className="font-handwriting text-xl text-muted-foreground max-w-xl mx-auto">
          Ideas, architectural questions, and research directions
          I want to explore next.
        </p>

      </div>

      {/* Sticky Notes */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-6 pb-6">

        {aiElement.map((idea, index) => (

          <Link
            key={idea.slug}
            href={`/ai-lab/${idea.slug}`}
            className="block h-full focus-visible:outline-2 focus-visible:outline-ring"
          >

            <div
              className={`sticky-note bg-note text-note-foreground h-full flex flex-col gap-4 ${
                index % 2 === 1 ? "sticky-note-alt" : ""
              }`}
            >

              <div className="flex items-center gap-2 font-handwriting text-xl">

                <Lightbulb size={18} />

                An idea...

              </div>

              <h3 className="font-architect text-2xl text-left">
                {idea.title}
              </h3>

              <p className="font-patrick-hand text-lg leading-relaxed text-left">
                {idea.excerpt}
              </p>

              <div className="mt-auto pt-3 flex items-center gap-2 font-kalam-hand text-sm">

                Explore this idea
                <ArrowUpRight size={15} />

              </div>

            </div>

          </Link>

        ))}

      </div>

    </section>
  );
}