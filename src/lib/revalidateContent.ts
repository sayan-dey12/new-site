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

  // Expire persistent detail data.

  revalidateTag(
    `published-detail:${kind}`,
    { expire: 0 }
  );

  // Revalidate listing and homepage.

  revalidatePath(paths.listing);
  revalidatePath("/");

  // Revalidate affected individual URLs.

  for (const slug of new Set(slugs)) {
    revalidatePath(
      `${paths.detail}/${slug}`
    );
  }
}