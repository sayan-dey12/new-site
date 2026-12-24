import Link from "next/link";
import Image from "next/image";
import type { BlogListItem } from "@/types/blog";

export default function FeaturedBlog({
  blog,
}: {
  blog: BlogListItem;
}) {
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className="group block w-full max-w-3xl mx-auto"
    >

      <article
        className="
          notebook-card
          notebook-card-hover
          p-2
        "
      >

        {/* Cover Image Container */}

        <div className="relative w-full aspect-video min-h-64 overflow-hidden rounded-md">

          <Image
            src={blog.cover || "/images/fallback.png"}
            alt={blog.title}
            fill
            preload
            sizes="(max-width: 1023px) calc(100vw - 96px), 680px"
            className="
              object-cover
              transition-transform duration-300
              group-hover:scale-[1.02]
              motion-reduce:transform-none
              motion-reduce:transition-none
            "
          />

          {/* Dark Overlay */}

          <div
            className="
              absolute inset-0
              bg-linear-to-t
              from-black/95
              via-black/65
              to-black/10
            "
          />

          {/* Article Information */}

          <div className="absolute bottom-0 left-0 z-10 w-full p-4 sm:p-6 space-y-2">

            <p className="font-handwriting text-xl text-[#E7D6A5]">
              Featured article
            </p>

            <h2 className="font-architect text-2xl sm:text-3xl text-white leading-tight line-clamp-2">
              {blog.title}
            </h2>

            <div className="font-mono text-xs sm:text-sm text-white/90 flex flex-wrap gap-x-2 gap-y-1">

              <span>{blog.authorName || "Admin"}</span>

              <span>•</span>

              <span>{blog.readingTime || "5 min read"}</span>

              <span>•</span>

              <span>
                {new Date(blog.createdAt).toLocaleDateString()}
              </span>

            </div>

            <p className="font-patrick-hand text-base sm:text-lg text-white/90 line-clamp-2">
              {blog.excerpt}
            </p>

          </div>

        </div>

      </article>

    </Link>
  );
}