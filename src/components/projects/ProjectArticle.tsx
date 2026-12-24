import "server-only";

import type { Project } from "@/types/project";

import AuthorSidebar from "@/components/blog/AuthorSidebar";

import ProjectMeta from "./ProjectMeta";
import ProjectAdminSection from "./ProjectAdminSection";
import ProjectContent from "./ProjectContent";
import ProjectMediaSection from "./ProjectMediaSection";
import ProjectLinksSection from "./ProjectLinkSection";
import ProjectCoverExpert from "./ProjectCoverExcerpt";

import NotebookArticleHeader from "@/components/utils/NotebookArticleHeader";

type Props = {
  project: Project;
  admin?: boolean;
};

export default function ProjectArticle({
  project,
  admin = false,
}: Props) {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    "http://localhost:3000";

  const url = `${baseUrl}/project/${project.slug}`;

  return (
    <div className="max-w-7xl mx-auto px-2 py-10 grid grid-cols-1 lg:grid-cols-5 gap-5">

      <div className="hidden lg:block" />

      <article className="lg:col-span-3 min-w-0">

        <NotebookArticleHeader
          title={project.title}
          backHref="/projects"
          backLabel="Back to Projects"
        >
          <ProjectMeta project={project} />
        </NotebookArticleHeader>

        {admin && (
          <ProjectAdminSection
            project={{
              slug: project.slug,
              featured: project.featured,
              published: project.published,
            }}
          />
        )}

        <ProjectCoverExpert project={project} />

        <ProjectLinksSection project={project} />

        <ProjectMediaSection project={project} />

        <ProjectContent project={project} />

        {!admin && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",

                name: project.title,
                description: project.excerpt,

                image:
                  project.coverImage ||
                  `${baseUrl}/default.jpg`,

                author: {
                  "@type": "Person",
                  name: "Sayan Dey",
                },

                publisher: {
                  "@type": "Organization",
                  name: "Sayan Builds",
                },

                applicationCategory:
                  "DeveloperApplication",

                applicationSubCategory:
                  project.category || "Web Development",

                operatingSystem: "Web",

                url,
                mainEntityOfPage: url,
                inLanguage: "en",

                offers: {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
                },

                sameAs: [
                  project.github,
                  project.demo,
                ].filter(Boolean),

                keywords: project.tags?.join(", "),

                datePublished: project.createdAt
                  ? new Date(project.createdAt).toISOString()
                  : undefined,

                dateModified: project.updatedAt
                  ? new Date(project.updatedAt).toISOString()
                  : undefined,
              }).replace(/</g, "\\u003c"),
            }}
          />
        )}

      </article>

      <aside className="lg:col-span-1 order-last lg:order-0">

        <div className="lg:sticky lg:top-24">
          <AuthorSidebar />
        </div>

      </aside>

    </div>
  );
}