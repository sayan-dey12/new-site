"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import ExperimentCard from "./ExperimentCard";
import AgentCard from "./AgentCard";

import { loadMoreAIElements } from "@/app/ai-lab/actions";

import type {
  AIListPage,
  AIListSection,
} from "@/types/ai-lab";

type Props = {
  initialPage: AIListPage;
  section: AIListSection;
};

const PAGE_SIZE = 3;

export default function ShowMoreAIElements({
  initialPage,
  section,
}: Props) {

  const [elements, setElements] = useState(
    initialPage.elements
  );

  const [nextCursor, setNextCursor] = useState(
    initialPage.nextCursor
  );

  const [visibleCount, setVisibleCount] = useState(
    initialPage.elements.length
  );

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string | null>(
    null
  );

  async function handleShowMore() {

    if (loading) return;

    setError(null);

    // Reuse previously loaded records.

    if (visibleCount < elements.length) {

      setVisibleCount((current) =>
        Math.min(
          current + PAGE_SIZE,
          elements.length
        )
      );

      return;
    }

    if (!nextCursor) return;

    setLoading(true);

    try {

      const nextPage = await loadMoreAIElements(
        section,
        nextCursor
      );

      setElements((current) => [
        ...current,
        ...nextPage.elements,
      ]);

      setVisibleCount(
        (current) =>
          current + nextPage.elements.length
      );

      setNextCursor(nextPage.nextCursor);

    } catch (error) {

      console.error(
        "Failed to load more AI elements:",
        error
      );

      setError(
        "Unable to load more items. Please try again."
      );

    } finally {

      setLoading(false);

    }
  }

  function handleShowLess() {

    setVisibleCount(initialPage.elements.length);
    setError(null);

  }

  const visibleElements = elements.slice(
    0,
    visibleCount
  );

  const hasMore =
    visibleCount < elements.length ||
    nextCursor !== null;

  if (elements.length === 0) {
    return (
      <p className="font-patrick-hand text-center text-muted-foreground py-8">
        {section === "experiments"
          ? "No experiments available yet."
          : "No AI agents available yet."}
      </p>
    );
  }

  return (
    <div className="space-y-8">

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-8">

        {visibleElements.map((element) =>
          section === "experiments" ? (
            <ExperimentCard
              key={element._id}
              aiElement={element}
            />
          ) : (
            <AgentCard
              key={element._id}
              aiElement={element}
            />
          )
        )}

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

        {visibleCount > initialPage.elements.length && (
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