import Link from "next/link";

import {
  FlaskConical,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import NotebookSectionHeading from "@/components/utils/NotebookSectionHeading";

const researchAreas = [
  "Agentic AI",
  "Multi-Agent Systems",
  "RAG",
  "LangGraph",
  "FastAPI",
  "Qdrant",
  "Distributed Systems",
  "Event-Driven Architecture",
];

export default function CurrentResearch() {
  return (
    <section className="space-y-6">

      <NotebookSectionHeading
        title="Current Research"
        variant="green"
      />

      <div className="notebook-card p-5 sm:p-8 space-y-5">

        {/* Research Label */}

        <div className="flex items-center flex-wrap gap-3">

          <div
            className="
              pencil-badge p-3
              bg-ink-green/10 text-ink-green
            "
          >
            <FlaskConical size={24} />
          </div>

          <span
            className="
              pencil-badge px-3 py-1
              font-handwriting text-lg
              text-ink-green
            "
          >
            Ongoing Research
          </span>

        </div>

        <div className="space-y-2">

          <h3 className="font-architect text-2xl text-foreground">
            AI-Powered Digital Exposure Intelligence Platform
          </h3>

          <p className="font-handwriting text-xl text-ink">
            Final-Year Engineering Capstone
          </p>

        </div>

        {/* Research Description */}

        <div
          className="
            font-patrick-hand text-lg
            leading-relaxed text-muted-foreground
            space-y-4
          "
        >

          <p>
            As part of my final-year engineering capstone,
            I am working on a research-oriented AI platform
            that explores misinformation evaluation, digital
            exposure analytics, and evidence-grounded reasoning.
          </p>

          <p>
            The platform combines agentic workflows,
            retrieval-augmented generation, asynchronous
            processing, relational and vector databases, and
            an architecture consisting of nine containerized
            services.
          </p>

          <p>
            My focus is on understanding how probabilistic AI
            reasoning can work alongside deterministic
            computation, structured workflows, and reliable
            backend engineering.
          </p>

        </div>

        {/* Research Areas */}

        <div className="flex flex-wrap gap-2">

          {researchAreas.map((area) => (
            <span
              key={area}
              className="
                pencil-badge
                font-mono text-xs
                px-3 py-1
                bg-muted text-foreground
              "
            >
              {area}
            </span>
          ))}

        </div>

        <Button
          asChild
          variant="outline"
          className="notebook-button"
        >

          <Link href="/ai-lab/ai-powered-digital-exposure-intelligence-platform">
            Explore Current Research
            <ArrowUpRight size={16} />
          </Link>

        </Button>

      </div>

    </section>
  );
}