import Image from "next/image";

import NotebookSectionHeading from "@/components/utils/NotebookSectionHeading";

export default function AboutIntro() {
  return (
    <section
      className="
        grid grid-cols-1
        md:grid-cols-[240px_minmax(0,1fr)]
        gap-8 items-start
      "
    >

      {/* Portrait */}

      <div className="space-y-4">

        <figure
          className="
            notebook-card
            p-3
            w-full max-w-60
            mx-auto
          "
        >

          <Image
            src="/me-photo.jpg"
            alt="Portrait of Sayan Dey"
            width={240}
            height={280}
            sizes="240px"
            className="
              w-full h-auto
              rounded-sm object-contain
            "
          />

          <figcaption
            className="
              font-kalam-hand text-xl
              text-ink text-center pt-3
            "
          >
            Sayan Dey
          </figcaption>

        </figure>

        <div className="text-center space-y-2">

          <span
            className="
              inline-block pencil-badge
              px-3 py-1
              font-handwriting text-lg
              text-ink-green bg-ink-green/10
            "
          >
            Open to Work
          </span>

          <p className="font-mono text-xs text-muted-foreground">
            B.Tech CSE • 2027
          </p>

        </div>

      </div>

      {/* Biography */}

      <div className="space-y-5">

        <NotebookSectionHeading
          title="A Little About Me"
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
            Hey, I&apos;m{" "}
            <span className="marker-highlight text-foreground">
              Sayan Dey
            </span>
            , a final-year B.Tech student in Computer Science
            and Engineering at MCKV Institute of Engineering,
            graduating in 2027.
          </p>

          <p>
            My engineering journey began with problem-solving,
            programming, and data structures before evolving
            into full-stack development. Building complete
            applications helped me understand how frontend
            interfaces, backend services, databases, and
            infrastructure work together.
          </p>

          <p>
            Over time, my interests expanded towards backend
            architecture, distributed systems, and artificial
            intelligence. Rather than simply integrating existing
            AI models, I began exploring how intelligent agents,
            retrieval systems, and custom AI platforms can be
            engineered from the ground up.
          </p>

          <p>
            Today, my work combines full-stack software
            engineering, applied AI, and system design.
            I enjoy understanding how systems work internally
            and using that knowledge to build reliable,
            maintainable, and scalable software.
          </p>

        </div>

        <p className="font-kalam-hand text-xl text-ink">
          Always curious. Always learning. Always building.
        </p>

      </div>

    </section>
  );
}