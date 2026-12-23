"use server";

import { getPublishedProjects } from "@/lib/projects";

import type {
  ProjectCursor,
  ProjectListPage,
} from "@/types/project";

export async function loadMoreProjects(
  cursor: ProjectCursor
): Promise<ProjectListPage> {
  if (
    !cursor ||
    typeof cursor.id !== "string" ||
    typeof cursor.createdAt !== "string" ||
    !/^[a-fA-F0-9]{24}$/.test(cursor.id) ||
    !Number.isFinite(Date.parse(cursor.createdAt))
  ) {
    throw new Error("Invalid project pagination cursor");
  }

  return getPublishedProjects(cursor);
}