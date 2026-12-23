import "server-only";

import { Types } from "mongoose";

import { connectDB } from "@/dbConfig/dbConfig";
import { AIElementModel } from "@/models/AiLab";

import type {
  AIListItem,
  AIIdeaItem,
  AIListSection,
  AIListCursor,
  AIListPage,
} from "@/types/ai-lab";

const PAGE_SIZE = 3;

const AI_CARD_FIELDS =
  "_id title slug excerpt category status tech coverImage tags github demo blog featured createdAt";

const AI_IDEA_FIELDS =
  "_id title slug excerpt";

type AIListDocument = Omit<AIListItem, "_id"> & {
  _id: Types.ObjectId;
  createdAt: Date;
};

type AIIdeaDocument = Omit<AIIdeaItem, "_id"> & {
  _id: Types.ObjectId;
};

function toAIListItem(
  element: AIListDocument
): AIListItem {
  return {
    _id: String(element._id),
    title: element.title,
    slug: element.slug,
    excerpt: element.excerpt,
    category: element.category,
    status: element.status,
    tech: element.tech ?? [],
    coverImage: element.coverImage,
    tags: element.tags ?? [],
    github: element.github,
    demo: element.demo,
    blog: element.blog,
    featured: element.featured,
  };
}

export async function getPublishedAIElements(
  section: AIListSection,
  cursor?: AIListCursor
): Promise<AIListPage> {

  await connectDB();

  const categoryFilter =
    section === "experiments"
      ? {
          $in: ["experiment", "tool", "research"],
        }
      : "agent";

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

  const documents = await AIElementModel.find({
    published: true,
    category: categoryFilter,
    status: { $ne: "idea" },
    ...cursorFilter,
  })
    .select(AI_CARD_FIELDS)
    .sort({ createdAt: -1, _id: -1 })
    .limit(PAGE_SIZE + 1)
    .lean<AIListDocument[]>();

  const hasMore = documents.length > PAGE_SIZE;

  const visibleDocuments =
    documents.slice(0, PAGE_SIZE);

  const lastElement =
    visibleDocuments[visibleDocuments.length - 1];

  return {
    elements: visibleDocuments.map(toAIListItem),

    nextCursor:
      hasMore && lastElement
        ? {
            createdAt:
              lastElement.createdAt.toISOString(),

            id: String(lastElement._id),
          }
        : null,
  };
}

export async function getUpcomingIdeas(): Promise<
  AIIdeaItem[]
> {

  await connectDB();

  const ideas = await AIElementModel.find({
    published: true,
    status: "idea",
  })
    .select(AI_IDEA_FIELDS)
    .sort({ createdAt: -1, _id: -1 })
    .lean<AIIdeaDocument[]>();

  return ideas.map((idea) => ({
    _id: String(idea._id),
    title: idea.title,
    slug: idea.slug,
    excerpt: idea.excerpt,
  }));
}

export async function getFeaturedAIElements(): Promise<
  AIListItem[]
> {

  await connectDB();

  const elements = await AIElementModel.find({
    published: true,
    featured: true,
  })
    .select(AI_CARD_FIELDS)
    .sort({ createdAt: -1, _id: -1 })
    .lean<AIListDocument[]>();

  return elements.map(toAIListItem);
}