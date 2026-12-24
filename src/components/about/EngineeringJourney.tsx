import {
  Code2,
  Layers,
  Network,
  Brain,
  FlaskConical,
  Rocket,
} from "lucide-react";

import NotebookSectionHeading from "@/components/utils/NotebookSectionHeading";

const journey = [
  {
    period: "The Beginning",
    title: "Computer Science Foundations",
    description:
      "Started with programming, problem-solving, data structures, algorithms, and understanding computer science fundamentals.",
    icon: Code2,
    color: "text-ink bg-ink/10",
  },
  {
    period: "2024-2025",
    title: "Full-Stack Engineering",
    description:
      "Built complete web applications while learning authentication, APIs, database design, frontend architecture, and deployment.",
    icon: Layers,
    color: "text-ink-green bg-ink-green/10",
  },
  {
    period: "2025–2026",
    title: "Backend & System Design",
    description:
      "Explored distributed messaging, reverse proxies, load balancing, caching, real-time communication, and performance optimization.",
    icon: Network,
    color: "text-ink-gold bg-ink-gold/10",
  },
  {
    period: "2026",
    title: "AI Engineering",
    description:
      "Developed intelligent agents, modular RAG systems, provider-independent LLM architectures, and AI-powered automation platforms.",
    icon: Brain,
    color: "text-ink bg-ink/10",
  },
  {
    period: "2026–Present",
    title: "Real-World Engineering & Research",
    description:
      "Developed business operations software during my internship and began working on a research-oriented AI platform for my final-year capstone.",
    icon: FlaskConical,
    color: "text-ink-green bg-ink-green/10",
  },
  {
    period: "The Next Chapter",
    title: "Professional Software Engineering",
    description:
      "Looking forward to contributing to meaningful software products while continuing to explore intelligent systems and scalable software architecture.",
    icon: Rocket,
    color: "text-ink-red bg-ink-red/10",
  },
];

export default function EngineeringJourney() {
  return (
    <section className="space-y-8">

      <div className="space-y-3">

        <NotebookSectionHeading
          title="My Engineering Journey"
          variant="underline"
        />

        <p className="font-handwriting text-xl text-muted-foreground">
          From writing my first programs to designing complete systems.
        </p>

      </div>

      {/* Timeline */}

      <ol
        className="
          relative ml-3 sm:ml-5
          border-l-2 border-dashed border-ink/40
          space-y-8
          pl-6 sm:pl-8
        "
      >

        {journey.map((item) => {
          const Icon = item.icon;

          return (
            <li
              key={item.title}
              className="relative"
            >

              {/* Timeline Marker */}

              <span
                aria-hidden="true"
                className="
                  absolute
                  -left-7.75 sm:-left-9.75
                  top-6 size-3
                  rounded-full bg-ink
                  ring-4 ring-background
                "
              />

              {/* Journey Card */}

              <div className="notebook-card p-5 space-y-3">

                <div className="flex items-start gap-3">

                  <div
                    className={`
                      pencil-badge p-2.5 shrink-0
                      ${item.color}
                    `}
                  >
                    <Icon size={20} />
                  </div>

                  <div className="space-y-1">

                    <span className="font-mono text-xs text-ink">
                      {item.period}
                    </span>

                    <h3 className="font-architect text-xl text-foreground">
                      {item.title}
                    </h3>

                  </div>

                </div>

                <p
                  className="
                    font-patrick-hand text-lg
                    leading-relaxed text-muted-foreground
                  "
                >
                  {item.description}
                </p>

              </div>

            </li>
          );
        })}

      </ol>

    </section>
  );
}