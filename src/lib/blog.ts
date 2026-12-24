import "server-only";

import { connectDB } from "@/dbConfig/dbConfig";
import { BlogModel } from "@/models/Blog";

import type { BlogType } from "@/types/blog";

import {
  createDetailAccess,
  serializeRecord,
  type DatabaseRecord,
} from "@/lib/detailAccess";

const access = createDetailAccess<BlogType>({
  kind: "blog",

  async findOne(slug, publishedOnly) {
    await connectDB();

    const blog = await BlogModel.findOne({
      slug,
      ...(publishedOnly
        ? { published: true }
        : {}),
    })
      .select("-__v")
      .lean<DatabaseRecord<BlogType>>();

    return blog
      ? serializeRecord<BlogType>(blog)
      : null;
  },

  async findAll() {
    await connectDB();

    const blogs = await BlogModel.find({})
      .select("-__v")
      .sort({ createdAt: -1, _id: -1 })
      .lean<DatabaseRecord<BlogType>[]>();

    return blogs.map((blog) =>
      serializeRecord<BlogType>(blog)
    );
  },
});

export const getBlog = access.getPublished;

export const getAdminBlog = access.getAdmin;

export const getAdminBlogs = access.getAdminList;