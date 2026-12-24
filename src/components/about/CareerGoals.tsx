import Link from "next/link";

import {
  ArrowUpRight,
  Briefcase,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import NotebookSectionHeading from "@/components/utils/NotebookSectionHeading";

const roles = [
  "Software Engineer",
  "Full-Stack Engineer",
  "Backend Engineer",
  "AI Engineer",
];

export default function CareerGoals() {
  return (
    <section className="space-y-6">

      <NotebookSectionHeading
        title="The Next Chapter"
        variant="green"
      />

      <div
        className="
          notebook-card
          p-6 sm:p-8
          space-y-5
        "
      >

        <div className="flex items-center flex-wrap gap-3">

          <div
            className="
              pencil-badge p-3
              text-ink-green bg-ink-green/10
            "
          >
            <Briefcase size={24} />
          </div>

          <span
            className="
              pencil-badge px-3 py-1
              font-handwriting text-lg
              text-ink-green bg-ink-green/10
            "
          >
            Open to Work
          </span>

        </div>

        <h3 className="font-architect text-2xl text-foreground">
          What I&apos;m Looking For
        </h3>

        <div
          className="
            font-patrick-hand text-lg sm:text-xl
            leading-relaxed text-muted-foreground
            space-y-4
          "
        >

          <p>
            As I approach graduation in 2027, I am looking
            for full-time software engineering opportunities
            where I can contribute to meaningful products,
            solve challenging engineering problems, and
            work alongside experienced engineers.
          </p>

          <p>
            I am particularly interested in teams building
            intelligent applications, scalable backend
            systems, and software platforms that solve
            real-world problems.
          </p>

          <p>
            I want to bring my full-stack foundation,
            AI engineering experience, and curiosity about
            system architecture into a professional
            engineering environment.
          </p>

        </div>

        {/* Preferred Roles */}

        <div className="flex flex-wrap gap-2">

          {roles.map((role) => (
            <span
              key={role}
              className="
                pencil-badge px-3 py-1
                font-mono text-xs
                bg-muted text-foreground
              "
            >
              {role}
            </span>
          ))}

        </div>

        <Button
          asChild
          className="notebook-button"
        >

          <Link href="/connect">
            Connect With Me
            <ArrowUpRight size={16} />
          </Link>

        </Button>

      </div>

    </section>
  );
}