import BlogTable from "@/components/admin/blogs/BlogTable";
import BlogHeader from "@/components/admin/blogs/BlogHeader";

import { getAdminBlogs } from "@/lib/blog";

export default async function BlogsPage() {

  const blogs = await getAdminBlogs();

  return (
    <div className="space-y-8">

      <BlogHeader />

      <BlogTable blogs={blogs} />

    </div>
  );
}