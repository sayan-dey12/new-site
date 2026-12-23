import { getBlog } from "@/lib/blog";
import BlogArticle from "@/components/blog/BlogArticle";

import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const revalidate = 300;

export const dynamicParams = true;

export async function generateStaticParams(): Promise<
  { slug: string }[]
> {
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }>}): Promise<Metadata> {

  const { slug } = await params

  const blog = await getBlog(slug)

  if (!blog) {
    return {
      title: "Blog Not Found",
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const baseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"

  const url = `${baseUrl}/blog/${blog.slug}`

  return {

    metadataBase: new URL(baseUrl),

    title: `${blog.title} | Sayan Builds`,
    
    description: blog.excerpt,

    keywords: blog.tags?.join(", "),

    authors: [{ name: blog.authorName }],

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      url,
      siteName: "Sayan Builds",
      images: [
        {
          url: blog.cover || "/default.jpg",
          width: 1200,
          height: 630,
        },
      ],
      type: "article",
      publishedTime: new Date(blog.createdAt).toISOString()    
    },

    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.excerpt,
      images: [blog.cover || "/default.jpg"],
    },

    alternates: {
      canonical: url,
    },

  }
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const blog = await getBlog(slug);

  if (!blog) return notFound();

  return <BlogArticle blog={blog} />;
}
