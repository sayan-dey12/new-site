import Link from "next/link";

import {
  Briefcase,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import NotebookSectionHeading from "@/components/utils/NotebookSectionHeading";

const technologies = [
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Prisma",
  "REST APIs",
  "RBAC",
  "Database Transactions",
  "Design Patterns",
];

export default function ProfessionalExperience() {
  return (
    <section className="space-y-6">

      <NotebookSectionHeading
        title="Professional Experience"
        variant="blue"
      />

      <div
        className="
          notebook-card
          p-5 sm:p-8
          space-y-5
        "
      >

        {/* Role */}

        <div className="flex items-start gap-4">

          <div
            className="
              pencil-badge p-3 shrink-0
              text-ink bg-ink/10
            "
          >
            <Briefcase size={24} />
          </div>

          <div className="space-y-2">

            <h3 className="font-architect text-2xl text-foreground">
              Software Development Intern
            </h3>

            <p className="font-handwriting text-xl text-muted-foreground">
              Interior Design & Business Operations
            </p>

            <div className="flex flex-wrap items-center gap-2">

              <span className="font-mono text-xs text-muted-foreground">
                2026 • 2 Months
              </span>

              <span
                className="
                  pencil-badge font-mono text-xs
                  px-2 py-1
                  bg-ink-green/10 text-ink-green
                "
              >
                Completed
              </span>

            </div>

          </div>

        </div>

        {/* Description */}

        <div
          className="
            font-patrick-hand text-lg
            leading-relaxed text-muted-foreground
            space-y-4
          "
        >

          <p>
            During my software development internship,
            I independently designed and developed an
            integrated business operations platform
            for an interior design company.
          </p>

          <p>
            The application centralizes project management,
            inventory tracking, employee allocation,
            material accounting, and custom estimation
            algorithms within a unified platform.
          </p>

        </div>

        {/* Responsibilities */}

        <div className="space-y-3">

          <h4 className="font-architect text-xl text-foreground">
            My Responsibilities
          </h4>

          <ul
            className="
              list-disc list-inside
              font-patrick-hand text-lg
              leading-relaxed text-muted-foreground
              space-y-2
            "
          >

            <li>
              Designed the application architecture and relational
              database models.
            </li>

            <li>
              Developed backend APIs and responsive frontend interfaces.
            </li>

            <li>
              Implemented authentication and role-based access control.
            </li>

            <li>
              Built domain-specific material estimation algorithms.
            </li>

            <li>
              Designed transactional workflows for inventory and
              resource management.
            </li>

          </ul>

        </div>

        {/* Outcome */}

        <div
          className="
            notebook-excerpt
            font-kalam-hand text-lg
            leading-relaxed
          "
        >
          Version 1 has been deployed and is currently used
          for selected internal business operations, with
          further development planned.
        </div>

        {/* Technologies */}

        <div className="flex flex-wrap gap-2">

          {technologies.map((technology) => (
            <span
              key={technology}
              className="
                pencil-badge
                font-mono text-xs
                bg-muted text-foreground
                px-3 py-1
              "
            >
              {technology}
            </span>
          ))}

        </div>

        <Button
          asChild
          variant="outline"
          className="notebook-button"
        >

          <Link href="/project/integrated-project-inventory-resource-management-system">
            View Project Case Study
            <ArrowUpRight size={16} />
          </Link>

        </Button>

      </div>

    </section>
  );
}