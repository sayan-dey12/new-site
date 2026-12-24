"use client";

import { useEffect } from "react";

import TagInput from
  "@/components/utils/new-page/TagInput";

type Props = {
  title: string;
  setTitle: (value: string) => void;

  slug: string;
  setSlug: (value: string) => void;

  excerpt: string;
  setExcerpt: (value: string) => void;

  tech: string[];
  setTech: (value: string[]) => void;
};

export default function AILabMetadata({
  title,
  setTitle,
  slug,
  setSlug,
  excerpt,
  setExcerpt,
  tech,
  setTech,
}: Props) {

  // Existing URL slug generation.

  useEffect(() => {

    const generatedSlug = title
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

    setSlug(generatedSlug);

  }, [title, setSlug]);

  return (
    <div className="space-y-4 m-4">

      {/* Title */}

      <input
        placeholder="AI Experiment Title"
        value={title}
        onChange={(event) =>
          setTitle(event.target.value)
        }
        className="
          w-full border p-3
          rounded-xl bg-card
        "
      />

      {/* Slug */}

      <input
        placeholder="Slug (example: mini-rag)"
        value={slug}
        onChange={(event) =>
          setSlug(event.target.value)
        }
        className="
          w-full border p-3
          rounded-xl bg-card
        "
      />

      {/* Excerpt */}

      <textarea
        placeholder="Short excerpt..."
        value={excerpt}
        onChange={(event) =>
          setExcerpt(event.target.value)
        }
        className="
          w-full border p-3
          rounded-xl bg-card
        "
      />

      {/* Technology Stack */}

      <TagInput
        tags={tech}
        setTags={setTech}
        mode="technology"
      />

    </div>
  );
}