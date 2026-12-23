import { getAI } from "@/lib/ai-lab";
import AIArticle from "@/components/ai-lab/AIArticle";

import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const revalidate = 300;

export const dynamicParams = true;

export async function generateStaticParams(): Promise<
  { slug: string }[]
> {
  return [];
}


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {

  const { slug } = await params
  const aiElement = await getAI(slug)

  if (!aiElement) {
    return {
      title: "AI Tool Not Found",
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"

  const url = `${baseUrl}/ai-lab/${aiElement.slug}`

  const image =
    aiElement.coverImage?.startsWith("http")
      ? aiElement.coverImage
      : `${baseUrl}${aiElement.coverImage || "/default.jpg"}`

  return {
    metadataBase: new URL(baseUrl),

    title: `${aiElement.title} | AI Tool | Sayan Builds`,
    
    description:
      aiElement.excerpt ||
      `Try ${aiElement.title}, an AI-powered tool built by Sayan.`,

    keywords: aiElement.tags?.join(", "),

    authors: [{ name: "Sayan Dey" }],

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      title: aiElement.title,
      description: aiElement.excerpt,
      url,
      siteName: "Sayan Builds",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
        },
      ],
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title: aiElement.title,
      description: aiElement.excerpt,
      images: [image],
    },

    alternates: {
      canonical: url,
    },
  }
}

export default async function AIElementPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const aiElement = await getAI(slug);

  if (!aiElement) return notFound();

  return <AIArticle aiElement={aiElement} />;
}