"use client";

import { useState } from "react";

import { X, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

type Props = {
  tags: string[];
  setTags: (tags: string[]) => void;

  mode?: "tag" | "technology";
};

export default function TagInput({
  tags,
  setTags,
  mode = "tag",
}: Props) {

  const [input, setInput] = useState("");

  const isTechnology = mode === "technology";

  // Preserve capitalization and punctuation.

  function normalizeValue(value: string) {

    return value
      .trim()
      .replace(
        /\s+/g,
        isTechnology ? " " : "-"
      );
  }

  // Compare values without changing their display.

  function comparisonValue(value: string) {

    return value
      .trim()
      .replace(/[\s-]+/g, "-")
      .toLowerCase();
  }

  function addTag() {

    const value = normalizeValue(input);

    if (!value) return;

    const alreadyExists = tags.some(
      (tag) =>
        comparisonValue(tag) ===
        comparisonValue(value)
    );

    if (alreadyExists) return;

    setTags([...tags, value]);

    setInput("");
  }

  function removeTag(tag: string) {

    setTags(
      tags.filter((item) => item !== tag)
    );
  }

  return (
    <div className="space-y-4 m-4">

      {/* Label */}

      <p className="
        font-architect text-lg
      ">
        {isTechnology
          ? "Technology Stack"
          : "Tags"}
      </p>

      {/* Input field */}

      <div className="
        flex flex-col sm:flex-row gap-2
      ">

        <input
          value={input}

          onChange={(event) =>
            setInput(event.target.value)
          }

          placeholder={
            isTechnology
              ? "Add technology (e.g. FastAPI)"
              : "Add tag"
          }

          aria-label={
            isTechnology
              ? "Add technology"
              : "Add tag"
          }

          className="
            notebook-input
            flex-1 min-w-0 w-full
            px-3 py-2
            outline-none
            focus-visible:ring-2
            focus-visible:ring-ring
          "

          onKeyDown={(event) => {

            if (event.key === "Enter") {
              event.preventDefault();
              addTag();
            }

          }}
        />

        <Button
          type="button"
          onClick={addTag}
          disabled={!input.trim()}
          className="notebook-button"
        >
          <Plus size={16} />

          Add
        </Button>

      </div>

      {/* Added values */}

      <div className="
        flex flex-wrap gap-2
      ">

        {tags.map((tag) => (

          <button
            type="button"
            key={tag}
            onClick={() => removeTag(tag)}
            aria-label={`Remove ${tag}`}
            className="
              pencil-badge
              inline-flex items-center
              gap-2 px-3 py-1
              bg-card text-card-foreground
              font-mono text-sm
              hover:bg-destructive/10
              hover:text-destructive
              transition-colors
              max-w-full
              wrap-anywhere
            "
          >
            <span>{tag}</span>

            <X
              size={14}
              className="shrink-0"
            />

          </button>

        ))}

      </div>

      <p className="
        font-handwriting
        text-lg text-muted-foreground
      ">
        Press Enter to add.
        Click a badge to remove it.
      </p>

    </div>
  );
}