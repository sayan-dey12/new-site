import { getProject } from "@/lib/project";
import ProjectArticle from "@/components/projects/ProjectArticle";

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
  const project = await getProject(slug)

  if (!project) {
    return {
      title: "Project Not Found",
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"

  const url = `${baseUrl}/project/${project.slug}`

  return {
    metadataBase: new URL(baseUrl),

    title: `${project.title} | Sayan Builds`,
    description: project.excerpt || "Explore this project built by Sayan",

    keywords: project.tags?.join(", "),

    authors: [{ name: "Sayan Dey" }],

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      title: project.title,
      description: project.excerpt,
      url,
      siteName: "Sayan Builds",
      images: [
        {
          url: project.coverImage?.startsWith("http")
              ? project.coverImage
              : `${baseUrl}${project.coverImage || "/default.jpg"}`,
          width: 1200,
          height: 630,
        },
      ],
      type: "website", // for projects
    },

    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.excerpt,
      images: [project.coverImage || "/default.jpg"],
    },

    alternates: {
      canonical: url,
    },
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = await getProject(slug);

  if (!project) return notFound();

  return <ProjectArticle project={project} />;
}