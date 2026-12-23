import { Badge } from "@/components/ui/badge"
import { Cpu, Server, Brain, Globe } from "lucide-react"

export default function ArchitectureSection() {
  const layers = [
    {
      title: "Interface Layer",
      description:
        "User-facing interfaces where AI tools, chat systems, and experiments are interacted with in real-time.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
      icon: Globe,
      color: "text-ink bg-ink/10",
    },
    {
      title: "Orchestration Layer",
      description:
        "Handles request flow, prompt construction, API calls, and coordination between different AI components.",
      tech: ["Next.js API Routes", "Server Actions", "Node.js"],
      icon: Server,
      color: "text-ink-green bg-ink-green/10",
    },
    {
      title: "AI Execution Layer",
      description:
        "Core intelligence powered by LLMs for reasoning, generation, and tool-based workflows.",
      tech: ["OpenAI API", "Prompt Engineering", "Function Calling"],
      icon: Brain,
      color: "text-ink-gold bg-ink-gold/10",
    },
    {
      title: "Memory & Infrastructure",
      description:
        "Manages state, caching, and scalability for AI interactions and real-time systems.",
      tech: ["Redis (Aiven)", "WebSockets", "Vercel"],
      icon: Cpu,
      color: "text-ink-red bg-ink-red/10",
    },
  ]

  return (
    <section className="space-y-12">

      {/* Section Header */}

      <div className="text-center space-y-3">

        <h2 className="font-architect text-3xl text-foreground">
          <span className="sketch-underline">
            AI System Architecture
          </span>
        </h2>

        <p className="font-handwriting text-xl text-muted-foreground max-w-2xl mx-auto">
          Most AI experiments in this lab follow a layered architecture
          combining interfaces, backend orchestration, AI models,
          and scalable infrastructure.
        </p>

      </div>

      {/* Architecture Cards */}

      <div className="grid md:grid-cols-2 gap-6">

        {layers.map((layer) => {
          const Icon = layer.icon

          return (
            <div
              key={layer.title}
              className="notebook-card h-full p-6 space-y-4"
            >

              {/* Icon and Title */}

              <div className="flex items-center gap-3">

                <div
                  className={`pencil-badge p-2.5 shrink-0 ${layer.color}`}
                >
                  <Icon size={22} />
                </div>

                <h3 className="font-architect text-xl text-foreground">
                  {layer.title}
                </h3>

              </div>

              {/* Description */}

              <p className="font-patrick-hand text-lg leading-relaxed text-muted-foreground">
                {layer.description}
              </p>

              {/* Technology Stack */}

              <div className="font-mono flex flex-wrap gap-2">

                {layer.tech.map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="pencil-badge bg-muted text-muted-foreground font-normal"
                  >
                    {tech}
                  </Badge>
                ))}

              </div>

            </div>
          )
        })}

      </div>
    </section>
  )
}