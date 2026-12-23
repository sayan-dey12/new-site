"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

type Props = {
  slug: string;
  initialViews: number;
  trackViews?: boolean;
};

export default function BlogViews({
  slug,
  initialViews,
  trackViews = true,
}: Props) {

  const [views, setViews] =
    useState(initialViews);

  const trackedSlug = useRef<string | null>(
    null
  );

  useEffect(() => {

    if (!trackViews) return;

    if (trackedSlug.current === slug) return;

    trackedSlug.current = slug;

    async function updateViews() {

      try {

        const res = await fetch(
          `/api/blog/${encodeURIComponent(slug)}/views`,
          {
            method: "POST",
            cache: "no-store",
          }
        );

        if (!res.ok) return;

        const result = await res.json();

        if (typeof result.views === "number") {
          setViews(result.views);
        }

      } catch (error) {

        console.error(
          "View tracking failed:",
          error
        );

      }
    }

    void updateViews();

  }, [slug, trackViews]);

  return (
    <span className="text-sm font-mono text-muted-foreground">
      {views} views
    </span>
  );
}