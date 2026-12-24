import NotebookSectionHeading from "@/components/utils/NotebookSectionHeading";

export default function EngineeringPhilosophy() {
  return (
    <section className="space-y-6">

      <NotebookSectionHeading
        title="My Engineering Philosophy"
        variant="underline"
      />

      <div
        className="
          font-patrick-hand
          text-lg sm:text-xl
          leading-relaxed
          text-muted-foreground
          space-y-4
        "
      >

        <p>
          I believe good software engineering begins with
          understanding the problem, not choosing the technology.
        </p>

        <p>
          Whether I am building a business application, an
          AI agent, or a distributed backend service, I try
          to understand its underlying mechanisms, architectural
          trade-offs, and real-world constraints.
        </p>

        <p>
          I prefer building modular systems that can evolve
          over time rather than tightly coupled solutions that
          become difficult to maintain.
        </p>

        <p>
          I enjoy working beyond the abstraction layer,
          understanding how technologies work internally,
          and applying those insights to practical engineering
          problems.
        </p>

      </div>

      {/* Handwritten Personal Note */}

      <blockquote
        className="
          page-sticky-note
          max-w-2xl mx-auto
          text-center space-y-4
        "
      >

        <p
          className="
            font-kalam-hand
            text-xl sm:text-2xl
            leading-relaxed
            text-note-foreground
          "
        >
          It&apos;s not just about making things work.
          It&apos;s about understanding how they work,
          why they work, and how they can work better.
        </p>

        <p
          className="
            font-handwriting text-xl
            text-note-foreground text-right
          "
        >
          — Sayan Dey
        </p>

      </blockquote>

    </section>
  );
}