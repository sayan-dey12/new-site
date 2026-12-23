export type ProjectStatus = | "completed" | "in-progress" | "planned"

export type ProjectCategory = | "fullstack" | "backend" | "frontend" | "ai" | "devops" | "systems" | "others"
 
export type Project = {
  _id: string
  title: string
  excerpt: string
  description: string
  slug:string
  coverImage: string

  images?: string[]
  category: ProjectCategory
  status: ProjectStatus

  tags: string[]

  github?: string
  demo?: string
  video?: string

  featured: boolean

  highlight?: string

  createdAt: Date | string
  updatedAt?: Date | string
  published: boolean
} 


export type ProjectListItem = Pick<
  Project,
  | "_id"
  | "title"
  | "slug"
  | "excerpt"
  | "coverImage"
  | "category"
  | "status"
  | "tags"
  | "github"
  | "demo"
  | "featured"
  | "highlight"
>;

export type ProjectCursor = {
  createdAt: string;
  id: string;
};

export type ProjectListPage = {
  projects: ProjectListItem[];
  nextCursor: ProjectCursor | null;
};