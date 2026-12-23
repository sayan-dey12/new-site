import "server-only";

import { connectDB } from "@/dbConfig/dbConfig";
import { AIElementModel } from "@/models/AiLab";

import type { AIElement } from "@/types/ai-lab";

import {
  createDetailAccess,
  serializeRecord,
  type DatabaseRecord,
} from "@/lib/detailAccess";

const access = createDetailAccess<AIElement>({
  kind: "ai-lab",

  async findOne(slug, publishedOnly) {
    await connectDB();

    const element = await AIElementModel.findOne({
      slug,
      ...(publishedOnly
        ? { published: true }
        : {}),
    })
      .select("-__v")
      .lean<DatabaseRecord<AIElement>>();

    return element
      ? serializeRecord<AIElement>(element)
      : null;
  },

  async findAll() {
    await connectDB();

    const elements = await AIElementModel.find({})
      .select("-__v")
      .sort({ createdAt: -1, _id: -1 })
      .lean<DatabaseRecord<AIElement>[]>();

    return elements.map((element) =>
      serializeRecord<AIElement>(element)
    );
  },
});

export const getAI = access.getPublished;

export const getAdminAI = access.getAdmin;

export const getAdminAIElements =
  access.getAdminList;