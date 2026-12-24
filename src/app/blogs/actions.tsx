"use server";

import { getPublishedBlogPage } from "@/lib/blogs";

import type {
  BlogCursor,
  BlogListPage,
} from "@/types/blog";

export async function loadBlogPage(
  query: string = "",
  cursor: BlogCursor | null = null
): Promise<BlogListPage> {

  // Validate the search query.

  if (
    typeof query !== "string" ||
    query.length > 120
  ) {
    throw new Error("Invalid search query");
  }

  const normalizedQuery = query.trim();

  const keywords = normalizedQuery
    .split(/\s+/)
    .filter(Boolean);

  if (keywords.length > 10) {
    throw new Error("Too many search keywords");
  }

  // Validate the pagination cursor.

  if (
    cursor !== null &&
    (
      typeof cursor !== "object" ||
      typeof cursor.id !== "string" ||
      typeof cursor.createdAt !== "string" ||
      !/^[a-fA-F0-9]{24}$/.test(cursor.id) ||
      !Number.isFinite(Date.parse(cursor.createdAt))
    )
  ) {
    throw new Error("Invalid blog pagination cursor");
  }

  return getPublishedBlogPage({
    query: normalizedQuery,
    cursor,
  });
}