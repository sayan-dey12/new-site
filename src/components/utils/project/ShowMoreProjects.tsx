"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import ProjectCard from "./ProjectCard";

import { loadMoreProjects } from "@/app/projects/actions";

import type {
  ProjectListPage,
} from "@/types/project";

type Props = {
  initialPage: ProjectListPage;
};

const PAGE_SIZE = 3;

export default function ShowMoreProjects({
  initialPage,
}: Props) {
  const [projects, setProjects] = useState(
    initialPage.projects
  );

  const [nextCursor, setNextCursor] = useState(
    initialPage.nextCursor
  );

  const [visibleCount, setVisibleCount] = useState(
    initialPage.projects.length
  );

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string | null>(
    null
  );

  async function handleShowMore() {
    if (loading) return;

    setError(null);

    // Reveal previously loaded projects
    // without requesting them again.
    if (visibleCount < projects.length) {
      setVisibleCount((current) =>
        Math.min(current + PAGE_SIZE, projects.length)
      );

      return;
    }

    if (!nextCursor) return;

    setLoading(true);

    try {
      const nextPage = await loadMoreProjects(nextCursor);

      setProjects((current) => [
        ...current,
        ...nextPage.projects,
      ]);

      setVisibleCount(
        (current) => current + nextPage.projects.length
      );

      setNextCursor(nextPage.nextCursor);

    } catch (error) {
      console.error("Failed to load more projects:", error);

      setError("Unable to load projects. Please try again.");

    } finally {
      setLoading(false);
    }
  }

  function handleShowLess() {
    setVisibleCount(initialPage.projects.length);
    setError(null);
  }

  const visibleProjects = projects.slice(
    0,
    visibleCount
  );

  const hasMore =
    visibleCount < projects.length ||
    nextCursor !== null;

  if (projects.length === 0) {
    return (
      <p className="font-patrick-hand text-center text-muted-foreground py-8">
        No projects available yet.
      </p>
    );
  }

  return (
    <div className="space-y-8">

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-8">

        {visibleProjects.map((project) => (
          <ProjectCard
            key={project._id}
            project={project}
          />
        ))}

      </div>

      {error && (
        <p
          role="alert"
          className="text-sm text-center text-destructive font-patrick-hand"
        >
          {error}
        </p>
      )}

      <div className="flex flex-wrap justify-center gap-3">

        {hasMore && (
          <Button
            className="font-mono bg-card shadow-md border border-border"
            onClick={handleShowMore}
            disabled={loading}
          >
            {loading ? "Loading..." : "Show More"}
          </Button>
        )}

        {visibleCount > initialPage.projects.length && (
          <Button
            className="font-mono bg-card shadow-md border border-border"
            onClick={handleShowLess}
            disabled={loading}
          >
            Show Less
          </Button>
        )}

      </div>

    </div>
  );
}