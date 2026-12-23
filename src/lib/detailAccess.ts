import "server-only";

import { cache } from "react";
import { unstable_cache } from "next/cache";
import { redirect } from "next/navigation";

import type { Types } from "mongoose";

import { isAdmin } from "@/lib/auth";

export type ContentKind =
  | "blog"
  | "project"
  | "ai-lab";

export type DatabaseRecord<T> =
  Omit<T, "_id"> & {
    _id: Types.ObjectId;
  };

export function serializeRecord<
  T extends { _id: string }
>(
  document: DatabaseRecord<T>
): T {
  return JSON.parse(
    JSON.stringify(document)
  ) as T;
}

type DetailAccessOptions<T> = {
  kind: ContentKind;

  findOne: (
    slug: string,
    publishedOnly: boolean
  ) => Promise<T | null>;

  findAll: () => Promise<T[]>;
};

async function requireAdmin() {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }
}

export function createDetailAccess<T>({
  kind,
  findOne,
  findAll,
}: DetailAccessOptions<T>) {

  // Persistent cache for published content only.

  const getCachedContent = unstable_cache(
    async (slug: string) => {
      return findOne(slug, true);
    },
    [`published-detail:${kind}:v1`],
    {
      revalidate: 300,
      tags: [`published-detail:${kind}`],
    }
  );

  // Request-level memoization.

  const getPublished = cache(
    async (slug: string) => {
      return getCachedContent(slug);
    }
  );

  // Private, uncached content retrieval.

  const getAdmin = async (slug: string) => {
    await requireAdmin();

    return findOne(slug, false);
  };

  // Private dashboard retrieval.

  const getAdminList = async () => {
    await requireAdmin();

    return findAll();
  };

  return {
    getPublished,
    getAdmin,
    getAdminList,
  };
}