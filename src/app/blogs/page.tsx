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

import { siteIdentity } from "@/lib/siteIdentity";

// export const dynamic = "force-dynamic";



const baseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),

  title: `Blogs | ${siteIdentity.professionalTitle} | ${siteIdentity.name}`,

  description:
    "Technical articles and engineering notes on software development, artificial intelligence, backend architecture, and system design by Sayan Dey.",

  keywords: siteIdentity.keywords,

  authors: [{ name: "Sayan Dey" }],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: `Blogs | ${siteIdentity.professionalTitle} | ${siteIdentity.name}`,
    description:
      "Technical articles and engineering notes on software development, artificial intelligence, backend architecture, and system design by Sayan Dey.",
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
    title: `Blogs | ${siteIdentity.professionalTitle} | ${siteIdentity.name}`,
    description:
      "Technical articles and engineering notes on software development, artificial intelligence, backend architecture, and system design by Sayan Dey.",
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

            name: `Blogs | ${siteIdentity.professionalTitle} | ${siteIdentity.name}`,
            description:
              "Technical articles and engineering notes on software development, artificial intelligence, backend architecture, and system design by Sayan Dey.",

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