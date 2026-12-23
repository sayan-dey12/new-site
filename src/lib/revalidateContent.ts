import "server-only";

import {
  revalidatePath,
  revalidateTag,
} from "next/cache";

import type { ContentKind } from "@/lib/detailAccess";

const contentPaths = {
  blog: {
    listing: "/blogs",
    detail: "/blog",
  },

  project: {
    listing: "/projects",
    detail: "/project",
  },

  "ai-lab": {
    listing: "/ai-lab",
    detail: "/ai-lab",
  },
};

export function revalidateContent(
  kind: ContentKind,
  slugs: string[] = []
) {
  const paths = contentPaths[kind];

  revalidateTag(
    `published-detail:${kind}`,
    { expire: 0 }
  );

  revalidatePath(paths.listing);

  revalidatePath("/");

  revalidatePath("/sitemap.xml");

  for (const slug of new Set(slugs)) {
    revalidatePath(
      `${paths.detail}/${slug}`
    );
  }
}