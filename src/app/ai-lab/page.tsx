import type { Metadata } from "next";

import HeroAI from "@/components/ai-lab/HeaderSection";
import AboutAI from "@/components/ai-lab/AboutSection";
import BorderModern from "@/components/utils/BorderModern";
import ButtonsAI from "@/components/ai-lab/ButtonsSection";
import ArchitectureSection from "@/components/ai-lab/ArchitectureSection";
import UpcomingSection from "@/components/ai-lab/UpcomingSection";
import ShowMoreAIElements from "@/components/ai-lab/ShowMoreAIElements";

import {
  getPublishedAIElements,
  getUpcomingIdeas,
} from "@/lib/ai-labs";

import { siteIdentity } from "@/lib/siteIdentity";

import NotebookSectionHeading from "@/components/utils/NotebookSectionHeading";

export const revalidate = 300;

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"

export const metadata: Metadata = {
  title: `AI Lab | ${siteIdentity.professionalTitle} | ${siteIdentity.name}`,

  description:
  "Explore Sayan Dey's AI engineering work, intelligent agents, retrieval-augmented generation, language modelling experiments, and applied AI research.",
    
  keywords: siteIdentity.keywords,

  authors: [{ name: "Sayan Dey" }],

  robots: {
    index: true,
    follow: true,
  },

  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  ),

  openGraph: {
    title: `AI Lab | ${siteIdentity.professionalTitle} | ${siteIdentity.name}`,
    description:
      "Explore Sayan Dey's AI engineering work, intelligent agents, retrieval-augmented generation, language modelling experiments, and applied AI research.",
    url: "/ai-lab",
    siteName: "Sayan Builds",
    images: [
      {
        url: `${baseUrl}/default.jpg`,
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: `AI Lab | ${siteIdentity.professionalTitle} | ${siteIdentity.name}`,
    description:
      "Explore Sayan Dey's AI engineering work, intelligent agents, retrieval-augmented generation, language modelling experiments, and applied AI research.",
    images: ["/default.jpg"],
  },

  alternates: {
    canonical: `${baseUrl}/ai-lab`,
  },
}

export default async function AILabPage() {

  const [experiments, agents, ideas] =
    await Promise.all([
      getPublishedAIElements("experiments"),
      getPublishedAIElements("agents"),
      getUpcomingIdeas(),
    ]);

  return (
    <main className="max-w-6xl mx-auto px-6 py-6 space-y-12">

      {/* HERO */}

      <section className="text-center space-y-6">

        <HeroAI />
        <ButtonsAI />

      </section>

      <BorderModern />

      {/* ABOUT */}

      <AboutAI />

      {/* EXPERIMENTS */}

      <section
        id="experiments"
        className="space-y-10 scroll-mt-20"
      >

        <NotebookSectionHeading
          title="AI Systems, Experiments & Research"
          variant="green"
          className="text-center"
        />

        <ShowMoreAIElements
          initialPage={experiments}
          section="experiments"
        />

      </section>

      {/* AGENTS */}

      <section className="space-y-10">

        <NotebookSectionHeading
          title="Agentic Systems"
          variant="blue"
          className="text-center"
        />

        <ShowMoreAIElements
          initialPage={agents}
          section="agents"
        />

      </section>

      <BorderModern />

      {/* ARCHITECTURE */}

      <section className="space-y-8 text-center">

        <ArchitectureSection />

      </section>

      <BorderModern />

      {/* FUTURE */}

      <section className="space-y-6 text-center">

        <UpcomingSection aiElement={ideas} />

      </section>

      {/* STRUCTURED DATA */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",

            name: "AI Lab - Sayan Builds",

            description:
              "A collection of AI tools, experiments, and intelligent agents built by Sayan.",

            url: `${baseUrl}/ai-lab`,

            inLanguage: "en",

            author: {
              "@type": "Person",
              name: "Sayan Dey",
            },

            publisher: {
              "@type": "Organization",
              name: "Sayan Builds",
            },
          }).replace(/</g, "\\u003c"),
        }}
      />

    </main>
  );
}