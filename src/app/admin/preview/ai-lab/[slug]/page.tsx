import { getAdminAI } from "@/lib/ai-lab";
import AIArticle from "@/components/ai-lab/AIArticle";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin AI Lab Preview",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AIPreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const aiElement = await getAdminAI(slug);

  if (!aiElement) return notFound();

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 pt-6 flex flex-wrap items-center gap-4 font-mono text-sm">

        <span>
          Admin Preview • {aiElement.published ? "Published" : "Draft"}
        </span>

        <Link
          href="/admin/ai-lab"
          className="underline"
        >
          Back to Dashboard
        </Link>

        {aiElement.published && (
          <Link
            href={`/ai-lab/${aiElement.slug}`}
            className="underline"
          >
            Public Page
          </Link>
        )}

      </div>

      <AIArticle aiElement={aiElement} admin />
    </>
  );
}