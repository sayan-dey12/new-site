import "server-only";

import { Types } from "mongoose";

import { connectDB } from "@/dbConfig/dbConfig";
import { ProjectModel } from "@/models/Project";

import type {
  ProjectListItem,
  ProjectCursor,
  ProjectListPage,
} from "@/types/project";

const PAGE_SIZE = 3;

const PROJECT_CARD_FIELDS =
  "_id title slug excerpt coverImage catagory status tags github demo featured highlight createdAt";

type ProjectListDocument = Omit<ProjectListItem, "_id"> & {
  _id: Types.ObjectId;
  createdAt: Date;
};

function toProjectListItem(
  project: ProjectListDocument
): ProjectListItem {
  return {
    _id: String(project._id),
    title: project.title,
    slug: project.slug,
    excerpt: project.excerpt,
    coverImage: project.coverImage,
    category: project.category,
    status: project.status,
    tags: project.tags ?? [],
    github: project.github,
    demo: project.demo,
    featured: project.featured,
    highlight: project.highlight,
  };
}

export async function getPublishedProjects(
  cursor?: ProjectCursor
): Promise<ProjectListPage> {
  await connectDB();

  const filter = cursor
    ? {
        published: true,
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
    : {
        published: true,
      };

  const documents = await ProjectModel.find(filter)
    .select(PROJECT_CARD_FIELDS)
    .sort({ createdAt: -1, _id: -1 })
    .limit(PAGE_SIZE + 1)
    .lean<ProjectListDocument[]>();

  const hasMore = documents.length > PAGE_SIZE;

  const visibleDocuments = documents.slice(0, PAGE_SIZE);

  const lastProject =
    visibleDocuments[visibleDocuments.length - 1];

  return {
    projects: visibleDocuments.map(toProjectListItem),

    nextCursor:
      hasMore && lastProject
        ? {
            createdAt: lastProject.createdAt.toISOString(),
            id: String(lastProject._id),
          }
        : null,
  };
}

export async function getFeaturedProjects(): Promise<
  ProjectListItem[]
> {
  await connectDB();

  const projects = await ProjectModel.find({
    published: true,
    featured: true,
  })
    .select(PROJECT_CARD_FIELDS)
    .sort({ createdAt: -1, _id: -1 })
    .lean<ProjectListDocument[]>();

  return projects.map(toProjectListItem);
}