import { z } from "zod";

const baseContentSchema = z.object({

  title: z.string().trim().min(1),

  slug: z.string()
    .trim()
    .min(1)
    .max(200)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),

  excerpt: z.string().trim().min(1),

  tags: z.array(z.string()).optional(),

  featured: z.boolean().optional(),

  published: z.boolean().optional(),

});

export const blogCreateSchema =
  baseContentSchema.extend({

    content: z.string().min(1),

    cover: z.string().optional(),

    catagory: z.string().optional(),

    authorName: z.string().optional(),

  }).strict();

export const projectCreateSchema =
  baseContentSchema.extend({

    description: z.string().min(1),

    coverImage: z.string().min(1),

    images: z.array(z.string()).optional(),

    category: z.enum([
      "fullstack",
      "backend",
      "frontend",
      "ai",
      "devops",
      "systems",
      "others",
    ]),

    status: z.enum([
      "completed",
      "in-progress",
      "planned",
    ]),

    github: z.string().optional(),

    demo: z.string().optional(),

    video: z.string().optional(),

    highlight: z.string().optional(),

  }).strict();

export const aiCreateSchema =
  baseContentSchema.extend({

    description: z.string().min(1),

    coverImage: z.string().min(1),

    images: z.array(z.string()).optional(),

    tech: z.array(z.string()).optional(),

    category: z.enum([
      "experiment",
      "agent",
      "tool",
      "research",
    ]),

    status: z.enum([
      "idea",
      "building",
      "completed",
      "archived",
    ]),

    github: z.string().optional(),

    demo: z.string().optional(),

    blog: z.string().optional(),

  }).strict();

export const blogUpdateSchema =
  blogCreateSchema.partial();

export const projectUpdateSchema =
  projectCreateSchema.partial();

export const aiUpdateSchema =
  aiCreateSchema.partial();