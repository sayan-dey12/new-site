import "server-only";

import { Types } from "mongoose";

import { connectDB } from "@/dbConfig/dbConfig";
import { BlogModel } from "@/models/Blog";

import type {
  BlogListItem,
  BlogCursor,
  BlogListPage,
} from "@/types/blog";

const PAGE_SIZE = 6;

const BLOG_CARD_FIELDS =
  "_id title slug excerpt cover createdAt readingTime featured published authorName";

type BlogListDocument = Omit<
  BlogListItem,
  "_id" | "createdAt"
> & {
  _id: Types.ObjectId;
  createdAt: Date;
};

// Convert MongoDB documents into serializable objects.

function toBlogListItem(
  blog: BlogListDocument
): BlogListItem {
  return {
    _id: String(blog._id),

    title: blog.title,
    slug: blog.slug,
    excerpt: blog.excerpt,

    cover: blog.cover,

    createdAt: blog.createdAt.toISOString(),

    readingTime: blog.readingTime,

    featured: blog.featured,
    published: blog.published,

    authorName: blog.authorName,
  };
}

// Escape special regular expression characters.

function escapeRegex(value: string): string {
  return value.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );
}

// Build keyword-based search conditions.

function buildSearchFilter(query: string) {

  const keywords = query
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (keywords.length === 0) {
    return {};
  }

  return {
    $and: keywords.map((keyword) => {

      const regex = new RegExp(
        escapeRegex(keyword),
        "i"
      );

      return {
        $or: [
          { title: regex },
          { slug: regex },
          { excerpt: regex },
          { tags: regex },
          { catagory: regex },
        ],
      };

    }),
  };
}

// Cursor-based listing and search.

export async function getPublishedBlogPage({
  query = "",
  cursor = null,
}: {
  query?: string;
  cursor?: BlogCursor | null;
} = {}): Promise<BlogListPage> {

  await connectDB();

  const searchFilter = buildSearchFilter(query);

  const cursorFilter = cursor
    ? {
        $or: [
          {
            createdAt: {
              $lt: new Date(cursor.createdAt),
            },
          },
          {
            createdAt: new Date(cursor.createdAt),

            _id: {
              $lt: new Types.ObjectId(cursor.id),
            },
          },
        ],
      }
    : {};

  const documents = await BlogModel.find({
    published: true,

    ...searchFilter,

    ...cursorFilter,
  })
    .select(BLOG_CARD_FIELDS)
    .sort({
      createdAt: -1,
      _id: -1,
    })
    .limit(PAGE_SIZE + 1)
    .lean<BlogListDocument[]>();

  const hasMore = documents.length > PAGE_SIZE;

  const visibleDocuments = documents.slice(
    0,
    PAGE_SIZE
  );

  const lastBlog =
    visibleDocuments[visibleDocuments.length - 1];

  return {
    blogs: visibleDocuments.map(toBlogListItem),

    nextCursor:
      hasMore && lastBlog
        ? {
            createdAt:
              lastBlog.createdAt.toISOString(),

            id: String(lastBlog._id),
          }
        : null,
  };
}

// Latest blogs — used by the homepage.

export async function getPublishedBlogs({
  limit = 6,
}: {
  limit?: number;
} = {}): Promise<BlogListItem[]> {

  await connectDB();

  const safeLimit = Math.min(
    12,
    Math.max(1, Math.floor(limit))
  );

  const blogs = await BlogModel.find({
    published: true,
  })
    .select(BLOG_CARD_FIELDS)
    .sort({
      createdAt: -1,
      _id: -1,
    })
    .limit(safeLimit)
    .lean<BlogListDocument[]>();

  return blogs.map(toBlogListItem);
}

// Featured blog.

export async function getFeaturedBlog():
  Promise<BlogListItem | null> {

  await connectDB();

  const blog = await BlogModel.findOne({
    published: true,
    featured: true,
  })
    .select(BLOG_CARD_FIELDS)
    .sort({
      createdAt: -1,
      _id: -1,
    })
    .lean<BlogListDocument>();

  return blog
    ? toBlogListItem(blog)
    : null;
}