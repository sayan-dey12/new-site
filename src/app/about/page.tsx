import ContactCard from "@/components/home/CTA/ContactCard";
import TechStackSection from "@/components/home/techStack/TechStackSection";
import { Metadata } from "next"

import Image from "next/image";

import NotebookPageHeader from "@/components/utils/NotebookPageHeader";
import NotebookSectionHeading from "@/components/utils/NotebookSectionHeading";

import {
  Code2,
  Server,
  Brain,
  BookOpen,
} from "lucide-react";

const focusAreas = [
  {
    title: "Full-Stack Development",
    description:
      "Building end-to-end applications with Next.js and modern full-stack technologies, focusing on authentication, APIs, databases and production-ready features.",
    icon: Code2,
    color: "text-ink bg-ink/10",
  },
  {
    title: "Backend & Systems",
    description:
      "Designing scalable backend systems and exploring caching, databases, real-time communication and performance optimization.",
    icon: Server,
    color: "text-ink-green bg-ink-green/10",
  },
  {
    title: "AI Integration",
    description:
      "Building LLM-powered applications, RAG pipelines, intelligent agents and tool-based workflows.",
    icon: Brain,
    color: "text-ink-gold bg-ink-gold/10",
  },
  {
    title: "Learning Mindset",
    description:
      "Continuously exploring software architecture, DevOps, distributed systems and advanced engineering concepts.",
    icon: BookOpen,
    color: "text-ink-red bg-ink-red/10",
  },
];

const baseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),

  title: "About Sayan Dey | Full-Stack Developer & AI Engineer",

  description:
    "Learn more about Sayan Dey, a full-stack developer building scalable backend systems, real-time applications, and AI-powered tools using modern technologies.",

  keywords: [
    "Sayan Dey",
    "Full Stack Developer",
    "Next.js Developer",
    "Backend Developer",
    "AI Developer",
    "Web Developer Portfolio",
    "MERN Stack Developer",
    "Software Engineer Student",
  ],

  authors: [{ name: "Sayan Dey" }],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "About Sayan Dey | Sayan Builds",
    description:
      "Explore the journey of Sayan Dey — building full-stack applications, real-time systems, and AI-powered tools.",
    url: `${baseUrl}/about`,
    siteName: "Sayan Builds",
    images: [
      {
        url: `${baseUrl}/default.jpg`,
        width: 1200,
        height: 630,
      },
    ],
    type: "profile",
  },

  twitter: {
    card: "summary_large_image",
    title: "About Sayan Dey | Sayan Builds",
    description:
      "Full-stack developer focused on backend systems, AI integration, and scalable applications.",
    images: [`${baseUrl}/default.jpg`],
  },

  alternates: {
    canonical: `${baseUrl}/about`,
  },
}

export default function AboutPage() {
  return (
    <section className="px-5 py-16">
      <div className="max-w-5xl mx-auto space-y-16">

        {/* Page Header */}

        <NotebookPageHeader
          title="About Me"
          description="A developer focused on building real-world products, scalable backend systems and intelligent AI applications."
          variant="yellow"
        />

        {/* Personal Introduction */}

        <section className="
          grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)]
          gap-8 items-start
        ">

          {/* Portrait */}

          <figure className="
            notebook-card
            p-3
            w-full max-w-60
            mx-auto
          ">

            <Image
              src="/me-photo.jpg"
              alt="Sayan Dey"
              width={240}
              height={280}
              sizes="240px"
              className="
                w-full h-auto
                rounded-sm object-contain
              "
            />

            <figcaption className="
              font-kalam-hand
              text-xl text-ink
              text-center pt-3
            ">
              Sayan Dey
            </figcaption>

          </figure>

          {/* Biography */}

          <div className="space-y-4">

            <NotebookSectionHeading title="My Journey" />

            <div className="
              font-patrick-hand
              text-lg sm:text-xl
              leading-relaxed
              text-muted-foreground
              space-y-4
            ">

              <p>
                Hey, I&apos;m{" "}
                <span className="marker-highlight text-foreground">
                  Sayan Dey
                </span>
                , a Computer Science student and developer who
                enjoys building things that solve real-world problems.
              </p>

              <p>
                My journey started with problem solving and Data
                Structures & Algorithms. Over time, I moved towards
                full-stack development, learning how real systems
                are designed, built and deployed.
              </p>

              <p>
                I have worked on real-time applications, management
                systems, developer tools and AI-powered applications.
                These projects helped me move beyond tutorials and
                understand practical software engineering.
              </p>

              <p>
                Currently, I&apos;m exploring backend architecture,
                DevOps, RAG systems and intelligent agents, with a
                focus on building reliable and scalable software.
              </p>

            </div>

            <p className="font-kalam-hand text-lg text-ink">
              Always learning, always building.
            </p>

          </div>

        </section>

        {/* Areas of Expertise */}

        <section className="space-y-6">

          <NotebookSectionHeading
            title="What I Do"
            variant="blue"
          />

          <div className="grid sm:grid-cols-2 gap-6">

            {focusAreas.map((area) => {
              const Icon = area.icon;

              return (
                <div
                  key={area.title}
                  className="notebook-card p-6 space-y-3 h-full"
                >

                  <div className={`
                    pencil-badge
                    w-12 h-12
                    flex items-center justify-center
                    ${area.color}
                  `}>
                    <Icon size={23} />
                  </div>

                  <h3 className="font-architect text-xl text-foreground">
                    {area.title}
                  </h3>

                  <p className="
                    font-patrick-hand text-lg
                    leading-relaxed text-muted-foreground
                  ">
                    {area.description}
                  </p>

                </div>
              );
            })}

          </div>

        </section>

        {/* Tech Stack */}

        <TechStackSection
          title="Tech I Work With"
          embedded
        />

        {/* Personal Vision */}

        <section className="
          page-sticky-note
          max-w-3xl mx-auto
          text-center space-y-4
        ">

          <NotebookSectionHeading title="What I’m Aiming For" />

          <p className="
            font-patrick-hand
            text-xl leading-relaxed
            text-note-foreground
          ">
            I&apos;m not just aiming to get good at coding.
            I want to become an engineer who can design, build
            and scale complete products from scratch, turning
            ideas into meaningful and impactful software.
          </p>

        </section>

        {/* Contact */}

        <ContactCard />

      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",

            name: "Sayan Dey",
            url: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/about`,

            jobTitle: "Full Stack Developer",

            description:
              "Full-stack developer building scalable systems, real-time applications, and AI-powered tools.",

            sameAs: [
              "https://github.com/sayan-dey12",
              "https://www.linkedin.com/in/sayan-dey-b37843378/",
              "https://x.com/sayan_dey12",
              "https://www.instagram.com/sayan_.dey_",
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}