import "server-only";

import { connectDB } from "@/dbConfig/dbConfig";
import { ProjectModel } from "@/models/Project";

import type { Project } from "@/types/project";

import {
  createDetailAccess,
  serializeRecord,
  type DatabaseRecord,
} from "@/lib/detailAccess";

const access = createDetailAccess<Project>({
  kind: "project",

  async findOne(slug, publishedOnly) {
    await connectDB();

    const project = await ProjectModel.findOne({
      slug,
      ...(publishedOnly
        ? { published: true }
        : {}),
    })
      .select("-__v")
      .lean<DatabaseRecord<Project>>();

    return project
      ? serializeRecord<Project>(project)
      : null;
  },

  async findAll() {
    await connectDB();

    const projects = await ProjectModel.find({})
      .select("-__v")
      .sort({ createdAt: -1, _id: -1 })
      .lean<DatabaseRecord<Project>[]>();

    return projects.map((project) =>
      serializeRecord<Project>(project)
    );
  },
});

export const getProject = access.getPublished;

export const getAdminProject = access.getAdmin;

export const getAdminProjects = access.getAdminList;