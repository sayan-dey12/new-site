import "server-only";

import type { AIElement } from "@/types/ai-lab";

import AuthorSidebar from "@/components/blog/AuthorSidebar";

import AIProjectMeta from "./AIProjectMeta";
import AIProjectAdminSection from "./AIProjectAdminSection";
import AIProjectCoverExpert from "./AIProjectCoverExcerpt";
import AIProjectLinksSection from "./AIProjectLinkSection";
import AIProjectMediaSection from "./AIProjectMediaSection";
import AIProjectContent from "./AIProjectContent";

import NotebookArticleHeader from "@/components/utils/NotebookArticleHeader";

type Props = {
  aiElement: AIElement;
  admin?: boolean;
};

export default function AIArticle({
  aiElement,
  admin = false,
}: Props) {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    "http://localhost:3000";

  const url = `${baseUrl}/ai-lab/${aiElement.slug}`;

  return (
    <div className="max-w-7xl mx-auto px-2 py-10 grid grid-cols-1 lg:grid-cols-5 gap-5">

      <div className="hidden lg:block" />

      <article className="lg:col-span-3 min-w-0">

        <NotebookArticleHeader
          title={aiElement.title}
          backHref="/ai-lab"
          backLabel="Back to AI Lab"
        >
          <AIProjectMeta AIElement={aiElement} />
        </NotebookArticleHeader>

        {admin && (
          <AIProjectAdminSection
            aiElement={{
              slug: aiElement.slug,
              featured: aiElement.featured,
              published: aiElement.published,
            }}
          />
        )}

        <AIProjectCoverExpert aiElement={aiElement} />

        <AIProjectLinksSection aiElement={aiElement} />

        <AIProjectMediaSection aiElement={aiElement} />

        <AIProjectContent aiElement={aiElement} />

        {!admin && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "WebApplication",

                name: aiElement.title,
                description: aiElement.excerpt,

                image:
                  aiElement.coverImage ||
                  `${baseUrl}/default.jpg`,

                author: {
                  "@type": "Person",
                  name: "Sayan Dey",
                },

                publisher: {
                  "@type": "Organization",
                  name: "Sayan Builds",
                },

                applicationCategory: "AIApplication",

                applicationSubCategory:
                  aiElement.category ||
                  "Artificial Intelligence",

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
                  aiElement.github,
                  aiElement.demo,
                ].filter(Boolean),

                keywords: aiElement.tags?.join(", "),

                datePublished: aiElement.createdAt
                  ? new Date(aiElement.createdAt).toISOString()
                  : undefined,

                dateModified: aiElement.updatedAt
                  ? new Date(aiElement.updatedAt).toISOString()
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