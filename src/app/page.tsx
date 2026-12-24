// export const runtime = "nodejs";
// export const dynamic = "force-dynamic";

import AiLabSection from "@/components/home/AiLabSection/AiLabSection";
import BlogSection from "@/components/home/BlogsSection/BlogSection";
import CTASection from "@/components/home/CTA/CTASection";
import FeaturedProjectsSection from "@/components/home/FeaturedProjectSection/FeaturedProjectsSection";
import HeroSection from "@/components/home/heroSection/heroSection";
import ProofOfWorkSection from "@/components/home/proofOfWorkSection/ProofOfWorkSection";
import TechStackSection from "@/components/home/techStack/TechStackSection";
import { Metadata } from "next"

import { siteIdentity } from "@/lib/siteIdentity";

const baseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),

  title: siteIdentity.title,

  description: siteIdentity.description,

  keywords: siteIdentity.keywords,

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Sayan Builds | Full Stack Developer & AI Engineer",
    description:
      "Explore projects, blogs, and AI tools built by Sayan Dey.",
    url: `${baseUrl}/`,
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
    title: "Sayan Builds",
    description:
      "Full-stack developer building AI tools and scalable applications.",
    images: [`${baseUrl}/default.jpg`],
  },

  alternates: {
    canonical: `${baseUrl}/`,
  },
}

export const revalidate = 300;

export default function Home() {
  return (
    <>
      <HeroSection/>
      <ProofOfWorkSection/>
      <AiLabSection/>
      <FeaturedProjectsSection/>
      <BlogSection/>
      <TechStackSection/>
      <CTASection/>

    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",

          "@id": `${baseUrl}/#person`,

          name: "Sayan Dey",
          url: baseUrl,

          description: siteIdentity.description,

          image: `${baseUrl}/default.jpg`,

          jobTitle: siteIdentity.professionalTitle,

          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": baseUrl,
          },

          sameAs: [
            "https://github.com/sayan-dey12",
            "https://www.linkedin.com/in/sayan-dey-b37843378/",
            "https://x.com/sayan_dey12",
            "https://www.instagram.com/sayan_.dey_",
          ],

          worksFor: {
            "@type": "Organization",
            name: "Sayan Builds",
          },

          knowsAbout: [
            "Software Engineering",
            "Full-Stack Development",
            "Backend Engineering",
            "System Design",
            "Distributed Systems",
            "Artificial Intelligence",
            "AI Engineering",
            "Retrieval-Augmented Generation",
            "Multi-Agent Systems",
            "Python",
            "TypeScript",
            "FastAPI",
            "Next.js",
            "PostgreSQL",
            "Docker",
            "Machine Learning",
          ],
        }).replace(/</g, "\\u003c"),
      }}
    />
    </>
  );
}
