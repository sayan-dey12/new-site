//export const runtime = "nodejs";

import FeaturedSection from "@/components/blog/FeaturedSection";
import HeroBlogs from "@/components/blog/HeroSection";
//import BlogCard from "@/components/utils/blogs/BlogCard";
//import ShowMore from "@/components/utils/ShowMore";
//import { BlogListItem} from "@/types/blog";
//import { BlogType } from "@/types/blog";
import { Metadata } from "next"
import {
  getPublishedBlogPage,
  getFeaturedBlog,
} from "@/lib/blogs";
import ShowMoreBlogs from "@/components/utils/blogs/ShowMoreBlogs";

// export const dynamic = "force-dynamic";



const baseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),

  title: "Blogs | Sayan Builds",

  description:
    "Read blogs on full-stack development, system design, AI, and backend engineering by Sayan.",

  keywords: [
    "developer blogs",
    "full stack blogs",
    "system design blogs",
    "AI blogs",
    "backend engineering",
    "Next.js blogs",
  ],

  authors: [{ name: "Sayan Dey" }],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Blogs | Sayan Builds",
    description:
      "Read blogs on full-stack development, system design, AI, and backend engineering.",
    url: `${baseUrl}/blogs`,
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
    title: "Blogs | Sayan Builds",
    description:
      "Read blogs on full-stack development, system design, AI, and backend engineering.",
    images: [`${baseUrl}/default.jpg`],
  },

  alternates: {
    canonical: `${baseUrl}/blogs`,
  },
}

export const revalidate = 300;

export default async function BlogsPage() {

  const [initialPage, featuredBlog] =
    await Promise.all([
      getPublishedBlogPage(),
      getFeaturedBlog(),
    ]);
  
  // const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/blog`, {
  //   cache: "no-store"
  // });

  // const result = await res.json();
  // const blogs: BlogType[] = result.data || [];
  
  // const featuredBlog = blogs.find( (blog)=> blog.featured===true)
  // console.log("featured blog: ",featuredBlog);


  return (
    
    <main className="min-h-screen">

      <div className="max-w-6xl mx-auto px-6 py-6 space-y-10">

        {/* Hero Section */}
        <section className="text-center">

          <HeroBlogs latest = {initialPage.blogs[0]}/>

          {/* Search */}
          <div className="mt-8">
            <input
              type="search"
              aria-label="Search articles"
              placeholder="Search articles..."
              className="
                notebook-input
                w-full
                max-w-md
                px-4
                py-3
                outline-none
                focus-visible:ring-2
                focus-visible:ring-ring
              "
            />
          </div>

        </section>

        {/* Featured Articles */}        
          <section>
            <FeaturedSection blog={featuredBlog ? { ...featuredBlog, authorName: "Sayan Dey" } : undefined} />
          </section>
        

        {/* Blog Grid */}
        <section>
            <ShowMoreBlogs
              initialPage={initialPage}
              featured={
                <FeaturedSection
                  blog={featuredBlog ?? undefined}
                />
              }
            />
        </section>

      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",

            name: "Blogs - Sayan Builds",
            description:
              "A collection of blogs on full-stack development, AI, and system design.",

            url: `${baseUrl}/blogs`,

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