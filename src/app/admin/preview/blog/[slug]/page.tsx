import { getAdminBlog } from "@/lib/blog";
import BlogArticle from "@/components/blog/BlogArticle";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Blog Preview",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function BlogPreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const blog = await getAdminBlog(slug);

  if (!blog) return notFound();

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 pt-6 flex flex-wrap items-center gap-4 font-mono text-sm">

        <span>
          Admin Preview • {blog.published ? "Published" : "Draft"}
        </span>

        <Link
          href="/admin/blogs"
          className="underline"
        >
          Back to Dashboard
        </Link>

        {blog.published && (
          <Link
            href={`/blog/${blog.slug}`}
            className="underline"
          >
            Public Page
          </Link>
        )}

      </div>

      <BlogArticle blog={blog} admin />
    </>
  );
}