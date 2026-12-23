export type AIElementCategory = | "experiment" | "agent" | "tool" | "research"

export type AIElementStatus = | "idea" | "building" | "completed" | "archived"
 
export type AIElement = {
  _id: string
  title: string
  slug: string
  excerpt: string
  description: string

  category: AIElementCategory
  status: AIElementStatus

  tech: string[]
  coverImage: string
  images?: string[]

  tags: string[]

  github?: string
  demo?: string
  blog?: string

  featured: boolean

  published: boolean

  createdAt: Date | string
  updatedAt: Date | string
}

export type AIListItem = Pick<
  AIElement,
  | "_id"
  | "title"
  | "slug"
  | "excerpt"
  | "category"
  | "status"
  | "tech"
  | "coverImage"
  | "tags"
  | "github"
  | "demo"
  | "blog"
  | "featured"
>;

export type AIIdeaItem = Pick<
  AIElement,
  "_id" | "title" | "slug" | "excerpt"
>;

export type AIListSection =
  | "experiments"
  | "agents";

export type AIListCursor = {
  createdAt: string;
  id: string;
};

export type AIListPage = {
  elements: AIListItem[];
  nextCursor: AIListCursor | null;
};