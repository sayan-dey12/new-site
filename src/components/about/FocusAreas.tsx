import {
  Code2,
  Brain,
  Network,
  FlaskConical,
} from "lucide-react";

import NotebookSectionHeading from "@/components/utils/NotebookSectionHeading";

const focusAreas = [
  {
    title: "Full-Stack Engineering",
    description:
      "Building complete software products, business management platforms, and custom applications by combining frontend architecture, backend APIs, relational databases, and maintainable business logic.",
    icon: Code2,
    color: "text-ink bg-ink/10",
  },
  {
    title: "AI Engineering",
    description:
      "Designing custom AI platforms, intelligent agents, retrieval-augmented generation systems, and AI-powered workflows with an emphasis on modularity and extensibility.",
    icon: Brain,
    color: "text-ink-gold bg-ink-gold/10",
  },
  {
    title: "Backend & System Design",
    description:
      "Exploring scalable backend architectures, distributed services, asynchronous processing, data consistency, real-time communication, and infrastructure optimization.",
    icon: Network,
    color: "text-ink-green bg-ink-green/10",
  },
  {
    title: "Applied AI Research",
    description:
      "Investigating neural language models, embeddings, retrieval architectures, multi-agent intelligence, and evidence-grounded reasoning through practical experiments and ongoing research.",
    icon: FlaskConical,
    color: "text-ink-red bg-ink-red/10",
  },
];

export default function FocusAreas() {
  return (
    <section className="space-y-6">

      <div className="space-y-3">

        <NotebookSectionHeading
          title="What I Do"
          variant="blue"
        />

        <p className="font-handwriting text-xl text-muted-foreground">
          The engineering disciplines I work with and continue to explore.
        </p>

      </div>

      <div className="grid sm:grid-cols-2 gap-6">

        {focusAreas.map((area) => {
          const Icon = area.icon;

          return (
            <div
              key={area.title}
              className="notebook-card p-6 space-y-4 h-full"
            >

              <div
                className={`
                  pencil-badge
                  w-12 h-12
                  flex items-center justify-center
                  ${area.color}
                `}
              >
                <Icon size={23} />
              </div>

              <h3 className="font-architect text-xl text-foreground">
                {area.title}
              </h3>

              <p
                className="
                  font-patrick-hand text-lg
                  leading-relaxed
                  text-muted-foreground
                "
              >
                {area.description}
              </p>

            </div>
          );
        })}

      </div>

    </section>
  );
}