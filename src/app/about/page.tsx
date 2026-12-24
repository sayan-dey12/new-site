import type { Metadata } from "next";

import NotebookPageHeader from "@/components/utils/NotebookPageHeader";

import AboutIntro from "@/components/about/AboutIntro";
import ProfessionalExperience from "@/components/about/ProfessionalExperience";
import CurrentResearch from "@/components/about/CurrentResearch";
import EngineeringJourney from "@/components/about/EngineeringJourney";
import FocusAreas from "@/components/about/FocusAreas";
import EngineeringPhilosophy from "@/components/about/EngineeringPhilosophy";
import CareerGoals from "@/components/about/CareerGoals";

import TechStackSection from "@/components/home/techStack/TechStackSection";
import ContactCard from "@/components/home/CTA/ContactCard";

const baseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

const pageTitle =
  "About Sayan Dey — Software & AI Engineering";

const pageDescription =
  "Explore Sayan Dey's engineering journey, professional internship experience, applied AI research, and work in full-stack development, backend engineering, and scalable system design.";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),

  title: pageTitle,

  description: pageDescription,

  keywords: [
    "Sayan Dey",
    "Sayan Builds",
    "Software Engineer",
    "Full Stack Engineer",
    "AI Engineer",
    "Backend Engineer",
    "System Design",
    "Distributed Systems",
    "Agentic AI",
    "RAG Systems",
    "Applied AI Research",
    "Python",
    "FastAPI",
    "TypeScript",
    "Next.js",
    "Computer Science Engineering Student",
  ],

  authors: [{ name: "Sayan Dey" }],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: pageTitle,

    description: pageDescription,

    url: `${baseUrl}/about`,

    siteName: "Sayan Builds",

    images: [
      {
        url: `${baseUrl}/default.jpg`,
        width: 1200,
        height: 630,
        alt: "About Sayan Dey",
      },
    ],

    type: "profile",
  },

  twitter: {
    card: "summary_large_image",

    title: pageTitle,

    description: pageDescription,

    images: [`${baseUrl}/default.jpg`],
  },

  alternates: {
    canonical: `${baseUrl}/about`,
  },
};

export default function AboutPage() {
  return (
    <main className="px-5 py-10 sm:py-16">

      <div className="max-w-5xl mx-auto space-y-14 sm:space-y-20">

        {/* ================= PAGE HEADER ================= */}

        <NotebookPageHeader
          title="About Me"
          description="A final-year Computer Science and Engineering student working at the intersection of software engineering, artificial intelligence, and system design."
          variant="yellow"
        />

        {/* ================= PERSONAL INTRODUCTION ================= */}

        <AboutIntro />

        {/* ================= PROFESSIONAL EXPERIENCE ================= */}

        <ProfessionalExperience />

        {/* ================= CURRENT RESEARCH ================= */}

        <CurrentResearch />

        {/* ================= ENGINEERING JOURNEY ================= */}

        <EngineeringJourney />

        {/* ================= ENGINEERING FOCUS AREAS ================= */}

        <FocusAreas />

        {/* ================= ENGINEERING TOOLKIT ================= */}

        <TechStackSection
          title="Engineering Toolkit"
          embedded
        />

        {/* ================= PERSONAL PHILOSOPHY ================= */}

        <EngineeringPhilosophy />

        {/* ================= CAREER GOALS ================= */}

        <CareerGoals />

        {/* ================= CONTACT ================= */}

        <ContactCard />

      </div>

      {/* ================= STRUCTURED DATA ================= */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",

            "@type": "Person",

            "@id": `${baseUrl}/#person`,

            name: "Sayan Dey",

            url: `${baseUrl}/about`,

            image: `${baseUrl}/me-photo.jpg`,

            jobTitle: "Software Engineer — AI & Systems",

            description:
              "Final-year Computer Science and Engineering student focused on full-stack software engineering, custom AI platforms, backend systems, and applied AI research.",

            knowsAbout: [
              "Software Engineering",
              "Full-Stack Engineering",
              "Backend Engineering",
              "System Design",
              "Distributed Systems",
              "Artificial Intelligence",
              "AI Engineering",
              "Retrieval-Augmented Generation",
              "Multi-Agent Systems",
              "Machine Learning",
              "Python",
              "TypeScript",
              "FastAPI",
              "Next.js",
              "PostgreSQL",
              "Docker",
            ],

            sameAs: [
              "https://github.com/sayan-dey12",
              "https://www.linkedin.com/in/sayan-dey-b37843378/",
              "https://x.com/sayan_dey12",
              "https://www.instagram.com/sayan_.dey_",
            ],

            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `${baseUrl}/about`,
            },

          }).replace(/</g, "\\u003c"),
        }}
      />

    </main>
  );
}