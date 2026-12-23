import { getAdminProject } from "@/lib/project";
import ProjectArticle from "@/components/projects/ProjectArticle";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Project Preview",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ProjectPreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = await getAdminProject(slug);

  if (!project) return notFound();

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 pt-6 flex flex-wrap items-center gap-4 font-mono text-sm">

        <span>
          Admin Preview • {project.published ? "Published" : "Draft"}
        </span>

        <Link
          href="/admin/projects"
          className="underline"
        >
          Back to Dashboard
        </Link>

        {project.published && (
          <Link
            href={`/project/${project.slug}`}
            className="underline"
          >
            Public Page
          </Link>
        )}

      </div>

      <ProjectArticle project={project} admin />
    </>
  );
}