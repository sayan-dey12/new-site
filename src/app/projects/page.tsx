import type { Metadata } from "next";

import FeaturedProjectCard from "@/components/utils/project/FeaturedProjectCard";

import HeroProjects from "@/components/projects/HeaderSection";

import SectionHeader from "@/components/utils/SectionHeader";

import ShowMoreProjects from "@/components/utils/project/ShowMoreProjects";

import {
  getPublishedProjects,
  getFeaturedProjects,
} from "@/lib/projects";

import { siteIdentity } from "@/lib/siteIdentity";

export const revalidate = 300;

const baseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),

  title: `Projects | ${siteIdentity.professionalTitle} | ${siteIdentity.name}`,

  description:
    "Explore real-world business platforms, custom AI systems, distributed backend services, and software engineering projects built by Sayan Dey.",

  keywords: siteIdentity.keywords,

  authors: [{ name: "Sayan Dey" }],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: `Projects | ${siteIdentity.professionalTitle} | ${siteIdentity.name}`,
    description:
      "Explore real-world business platforms, custom AI systems, distributed backend services, and software engineering projects built by Sayan Dey.",
    url: `${baseUrl}/projects`,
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
    title: `Projects | ${siteIdentity.professionalTitle} | ${siteIdentity.name}`,
    description:
      "Explore real-world business platforms, custom AI systems, distributed backend services, and software engineering projects built by Sayan Dey.",
    images: [`${baseUrl}/default.jpg`],
  },

  alternates: {
    canonical: `${baseUrl}/projects`,
  },
}


export default async function ProjectsPage() {

  // const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/project?`, {
  //       cache: "no-store"
  //     });
    
  // const result = await res.json();
  // const projects: Project[] = result?.data ?? [];

  // const featuredProjects = projects.filter(
  //   (p) => p.featured === true
  // )

  // const otherProjects = projects.filter(
  //   (p) => p.featured === false
  // )

  //new fetching logic with pagination and cursor-based fetching

  const [initialPage, featuredProjects] =
    await Promise.all([
      getPublishedProjects(),
      getFeaturedProjects(),
    ]);

  return (
    <main className="min-h-screen">
    <div className="max-w-6xl mx-auto px-6 py-6">

      {/* Hero Section */}

      <section className="text-center mb-16">

        <HeroProjects/>

      </section>


      {/* Featured Projects */}

      <section className="space-y-10">

        <div>

          <SectionHeader
            title="Featured Projects"
            subtitle="Selected engineering work showcasing practical problem-solving, software architecture, and intelligent product development."
          />

        </div>

        <div className="space-y-10">

          {featuredProjects.map((project) => (
            <FeaturedProjectCard
              key={project._id}
              project={project}
            />
          ))}

        </div>

      </section>


      {/* All Projects */}

      <section className="space-y-10">

        <div>
          <SectionHeader
            title="All Projects"
            subtitle="Explore my engineering journey through full-stack applications, AI platforms, backend systems, and developer tools."
          />

        </div>

        <div>

          {/* <ShowMore initialCount={3}>
            {projects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </ShowMore> */}

          <ShowMoreProjects initialPage={initialPage} />

        </div>

      </section>
    </div>

    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",

          name: "Projects - Sayan Builds",
          description:
            "A collection of full-stack, backend, and AI projects built by Sayan.",

          url: `${baseUrl}/projects`,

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
  )
}