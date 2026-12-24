import "server-only";

import type { BlogType } from "@/types/blog";

import BlogContent from "@/components/blog/BlogContent";
import BlogMeta from "@/components/blog/BlogMeta";
import BlogTags from "@/components/blog/BlogTags";
import AuthorSidebar from "@/components/blog/AuthorSidebar";
import BlogAdminSection from "@/components/blog/BlogAdminSection";

import NotebookArticleHeader from "@/components/utils/NotebookArticleHeader";

type Props = {
  blog: BlogType;
  admin?: boolean;
};

export default function BlogArticle({
  blog,
  admin = false,
}: Props) {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    "http://localhost:3000";

  const url = `${baseUrl}/blog/${blog.slug}`;

  return (
    <div className="max-w-7xl mx-auto px-2 py-10 grid grid-cols-1 lg:grid-cols-5 gap-5">

      <div className="hidden lg:block" />

      <article className="lg:col-span-3 min-w-0">

        <NotebookArticleHeader
          title={blog.title}
          backHref="/blogs"
          backLabel="Back to Blogs"
        >
          <BlogMeta blog={blog} />
        </NotebookArticleHeader>


        {admin && (
          <BlogAdminSection
            blog={{
              slug: blog.slug,
              featured: blog.featured,
              published: blog.published,
            }}
          />
        )}

        <BlogContent blog={blog} />

        <BlogTags
          blog={blog}
          trackViews={!admin}
        />

        {!admin && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                headline: blog.title,
                description: blog.excerpt,
                image: blog.cover,

                author: {
                  "@type": "Person",
                  name: blog.authorName,
                },

                publisher: {
                  "@type": "Organization",
                  name: "Sayan Builds",
                },

                mainEntityOfPage: url,

                datePublished:
                  new Date(blog.createdAt).toISOString(),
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