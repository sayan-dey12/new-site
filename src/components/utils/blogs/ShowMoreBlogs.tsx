"use client";

import {
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import {
  Search,
  X,
  Loader2,
  BookOpen,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import BlogCard from "./BlogCard";

import { loadBlogPage } from "@/app/blogs/actions";

import type {
  BlogListPage,
} from "@/types/blog";

type Props = {
  initialPage: BlogListPage;
  featured?: ReactNode;
};

const PAGE_SIZE = 6;

export default function ShowMoreBlogs({
  initialPage,
  featured,
}: Props) {

  // Search state.

  const [query, setQuery] = useState("");

  const [activeQuery, setActiveQuery] =
    useState("");

  // Pagination state.

  const [blogs, setBlogs] = useState(
    initialPage.blogs
  );

  const [nextCursor, setNextCursor] = useState(
    initialPage.nextCursor
  );

  const [visibleCount, setVisibleCount] =
    useState(initialPage.blogs.length);

  // Loading and error state.

  const [pending, setPending] = useState<
    "search" | "more" | null
  >(null);

  const [error, setError] = useState<
    string | null
  >(null);

  const loading = pending !== null;

  const isSearching = activeQuery.length > 0;

  // Restore the initial blog listing.

  function handleClearSearch() {

    if (loading) return;

    setQuery("");
    setActiveQuery("");

    setBlogs(initialPage.blogs);

    setNextCursor(initialPage.nextCursor);

    setVisibleCount(initialPage.blogs.length);

    setError(null);
  }

  // Search for matching blog articles.

  async function handleSearch(
    event: FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();

    if (loading) return;

    const normalizedQuery = query.trim();

    setError(null);

    if (!normalizedQuery) {
      handleClearSearch();
      return;
    }

    if (
      normalizedQuery.split(/\s+/).length > 10
    ) {
      setError(
        "Please search using a maximum of 10 words."
      );
      return;
    }

    setPending("search");

    try {

      const result = await loadBlogPage(
        normalizedQuery,
        null
      );

      setQuery(normalizedQuery);

      setActiveQuery(normalizedQuery);

      setBlogs(result.blogs);

      setNextCursor(result.nextCursor);

      setVisibleCount(result.blogs.length);

    } catch (error) {

      console.error(
        "Failed to search blogs:",
        error
      );

      setError(
        "Unable to search articles. Please try again."
      );

    } finally {

      setPending(null);

    }
  }

  // Load the next cursor-based page.

  async function handleShowMore() {

    if (loading) return;

    setError(null);

    // Reveal previously loaded blogs without
    // sending another request.

    if (visibleCount < blogs.length) {

      setVisibleCount((current) =>
        Math.min(
          current + PAGE_SIZE,
          blogs.length
        )
      );

      return;
    }

    if (!nextCursor) return;

    setPending("more");

    try {

      const nextPage = await loadBlogPage(
        activeQuery,
        nextCursor
      );

      // Prevent accidental duplicate entries.

      const existingIds = new Set(
        blogs.map((blog) => blog._id)
      );

      const newBlogs = nextPage.blogs.filter(
        (blog) => !existingIds.has(blog._id)
      );

      setBlogs((current) => [
        ...current,
        ...newBlogs,
      ]);

      setVisibleCount(
        (current) => current + newBlogs.length
      );

      setNextCursor(nextPage.nextCursor);

    } catch (error) {

      console.error(
        "Failed to load more blogs:",
        error
      );

      setError(
        "Unable to load more articles. Please try again."
      );

    } finally {

      setPending(null);

    }
  }

  // Collapse previously expanded articles.

  function handleShowLess() {

    setVisibleCount(
      Math.min(PAGE_SIZE, blogs.length)
    );

    setError(null);
  }

  const visibleBlogs = blogs.slice(
    0,
    visibleCount
  );

  const hasMore =
    visibleCount < blogs.length ||
    nextCursor !== null;

  return (
    <div className="space-y-10">

      {/* ================= SEARCH BOX ================= */}

      <form
        role="search"
        aria-label="Search blog articles"
        onSubmit={handleSearch}
        className="max-w-2xl mx-auto space-y-3"
      >

        <div className="
          flex flex-col sm:flex-row
          items-stretch gap-3
        ">

          {/* SEARCH INPUT CONTAINER */}

          <div className="
            notebook-input
            flex flex-1 items-center
            min-w-0 gap-3 px-4 py-2
            focus-within:ring-2
            focus-within:ring-ring
          ">

            <Search
              aria-hidden="true"
              className="
                size-5 shrink-0
                text-muted-foreground
              "
            />

            <input
              type="search"
              name="query"
              value={query}
              onChange={(event) =>
                setQuery(event.target.value)
              }
              maxLength={120}
              disabled={loading}
              autoComplete="off"
              aria-label="Search articles"
              placeholder="Search my notebook..."
              className="
                flex-1 min-w-0 w-full
                bg-transparent
                border-0 outline-none
                font-patrick-hand text-lg
                text-foreground
                placeholder:text-muted-foreground
                disabled:opacity-60
              "
            />

          </div>

          {/* SEARCH BUTTON */}

          <Button
            type="submit"
            disabled={loading}
            className="
              notebook-button
              bg-primary text-primary-foreground
              h-auto min-h-12 px-5
            "
          >
            {pending === "search" ? (
              <>
                <Loader2 className="animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <Search />
                Search
              </>
            )}
          </Button>

          {/* CLEAR BUTTON */}

          {(query || isSearching) && (
            <Button
              type="button"
              variant="outline"
              disabled={loading}
              onClick={handleClearSearch}
              className="
                notebook-button
                h-auto min-h-12
              "
            >
              <X />
              Clear
            </Button>
          )}

        </div>

        <p className="
          text-center font-handwriting
          text-xl text-muted-foreground
        ">
          Find articles by title, topic or technology.
        </p>

      </form>

      {/* ================= FEATURED BLOG ================= */}

      {!isSearching && featured}

      {/* ================= RESULTS HEADING ================= */}

      <div className="space-y-2">

        <h2 className="
          font-architect text-2xl md:text-3xl
          sketch-underline
        ">
          {isSearching
            ? "Search Results"
            : "All Articles"}
        </h2>

        <p
          aria-live="polite"
          className="
            font-handwriting text-xl
            text-muted-foreground
            wrap-break-word
          "
        >
          {isSearching
            ? `Showing ${visibleBlogs.length} ${
                visibleBlogs.length === 1
                  ? "article"
                  : "articles"
              } for "${activeQuery}"`
            : "Explore my notes on software engineering, artificial intelligence, and system architecture."}
        </p>

      </div>

      {/* ================= ARTICLE GRID ================= */}

      <div aria-busy={loading}>

        {visibleBlogs.length > 0 ? (

          <div className="
            grid gap-8
            sm:grid-cols-2
            lg:grid-cols-3
          ">

            {visibleBlogs.map((blog) => (
              <BlogCard
                key={blog._id}
                blog={blog}
              />
            ))}

          </div>

        ) : (

          /* Empty state */

          <div className="
            notebook-card
            max-w-xl mx-auto
            text-center p-8 space-y-4
          ">

            <BookOpen className="
              size-10 mx-auto text-ink
            " />

            <h3 className="
              font-architect text-2xl
            ">
              {isSearching
                ? "No matching articles"
                : "No articles yet"}
            </h3>

            <p className="
              font-patrick-hand text-lg
              text-muted-foreground
            ">
              {isSearching
                ? "Try a different title, technology or keyword."
                : "New technical notes will appear here soon."}
            </p>

            {isSearching && (
              <Button
                type="button"
                variant="outline"
                disabled={loading}
                className="notebook-button"
                onClick={handleClearSearch}
              >
                View All Articles
              </Button>
            )}

          </div>

        )}

      </div>

      {/* ================= ERROR MESSAGE ================= */}

      {error && (
        <p
          role="alert"
          className="
            font-patrick-hand
            text-lg text-destructive
            text-center
          "
        >
          {error}
        </p>
      )}

      {/* ================= PAGINATION ================= */}

      <div className="
        flex flex-wrap
        justify-center gap-3
      ">

        {hasMore && (
          <Button
            type="button"
            variant="outline"
            className="notebook-button"
            onClick={handleShowMore}
            disabled={loading}
          >
            {pending === "more" ? (
              <>
                <Loader2 className="animate-spin" />
                Loading...
              </>
            ) : (
              "Show More"
            )}
          </Button>
        )}

        {visibleCount > PAGE_SIZE && (
          <Button
            type="button"
            variant="outline"
            className="notebook-button"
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