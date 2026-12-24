import { Badge } from "@/components/ui/badge";

import {
  Globe,
  Server,
  Brain,
  Search,
  Database,
  Container,
} from "lucide-react";

const layers = [
  {
    title: "Interface & Access",
    description:
      "Web interfaces, CLI applications, API endpoints, and streaming interfaces through which users interact with intelligent systems.",
    tech: [
      "Next.js",
      "React",
      "Commander.js",
      "FastAPI",
    ],
    icon: Globe,
    color: "text-ink bg-ink/10",
  },
  {
    title: "Application & Orchestration",
    description:
      "Coordinates request flows, agent execution, structured data validation, and multi-step AI workflows.",
    tech: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Pydantic",
    ],
    icon: Server,
    color: "text-ink-green bg-ink-green/10",
  },
  {
    title: "AI Execution",
    description:
      "Handles language model inference, structured reasoning, tool calling, and provider-independent AI execution.",
    tech: [
      "Groq",
      "Ollama",
      "OpenRouter",
      "Tool Calling",
    ],
    icon: Brain,
    color: "text-ink-gold bg-ink-gold/10",
  },
  {
    title: "Knowledge & Retrieval",
    description:
      "Manages document processing, vector embeddings, semantic retrieval, and evidence-grounded generation.",
    tech: [
      "RAG",
      "Qdrant",
      "Hugging Face",
      "LangChain",
      "Tavily",
    ],
    icon: Search,
    color: "text-ink bg-ink/10",
  },
  {
    title: "Data & State Management",
    description:
      "Maintains persistent application data, conversation state, asynchronous queues, caching, and data consistency.",
    tech: [
      "PostgreSQL",
      "SQLAlchemy",
      "Redis",
      "Valkey",
    ],
    icon: Database,
    color: "text-ink-green bg-ink-green/10",
  },
  {
    title: "Infrastructure & Reliability",
    description:
      "Supports containerized services, background processing, modular infrastructure, and maintainable deployment environments.",
    tech: [
      "Docker",
      "Docker Compose",
      "RQ",
      "Linux",
    ],
    icon: Container,
    color: "text-ink-red bg-ink-red/10",
  },
];

export default function ArchitectureSection() {
  return (
    <section className="space-y-12">

      {/* Section Header */}

      <div className="text-center space-y-3">

        <h2 className="font-architect text-3xl text-foreground">
          <span className="sketch-underline">
            AI Engineering Architecture
          </span>
        </h2>

        <p className="
          font-handwriting text-xl
          text-muted-foreground max-w-2xl mx-auto
        ">
          The architectural building blocks I use across my AI
          projects, combining intelligence, software engineering,
          data infrastructure, and reliable execution.
        </p>

      </div>

      {/* Architecture Cards */}

      <div className="grid md:grid-cols-2 gap-6">

        {layers.map((layer) => {
          const Icon = layer.icon;

          return (
            <div
              key={layer.title}
              className="notebook-card h-full p-6 space-y-4 text-left"
            >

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

              <p className="
                font-patrick-hand text-lg
                leading-relaxed text-muted-foreground
              ">
                {layer.description}
              </p>

              <div className="font-mono flex flex-wrap gap-2">

                {layer.tech.map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="pencil-badge bg-muted text-foreground font-normal"
                  >
                    {tech}
                  </Badge>
                ))}

              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}