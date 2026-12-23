"use server";

import { getPublishedAIElements } from "@/lib/ai-labs";

import type {
  AIListSection,
  AIListCursor,
  AIListPage,
} from "@/types/ai-lab";

export async function loadMoreAIElements(
  section: AIListSection,
  cursor: AIListCursor
): Promise<AIListPage> {

  if (
    section !== "experiments" &&
    section !== "agents"
  ) {
    throw new Error("Invalid AI Lab section");
  }

  if (
    !cursor ||
    typeof cursor.id !== "string" ||
    typeof cursor.createdAt !== "string" ||
    !/^[a-fA-F0-9]{24}$/.test(cursor.id) ||
    !Number.isFinite(Date.parse(cursor.createdAt))
  ) {
    throw new Error("Invalid pagination cursor");
  }

  return getPublishedAIElements(section, cursor);
}