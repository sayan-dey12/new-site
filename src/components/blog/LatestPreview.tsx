import Link from "next/link";
import Image from "next/image";

export default function LatestPreview({
  latest,
}: {
  latest?: {
    title: string;
    slug: string;
    cover?: string;
  };
}) {
  if (!latest) return null;

  return (
    <Link
      href={`/blog/${latest.slug}`}
      className="
        notebook-card
        notebook-card-hover
        group
        flex items-center gap-3
        justify-center
        mt-5 px-4 py-3
        text-card-foreground
      "
    >

      <Image
        src={latest.cover || "/images/fallback.png"}
        width={36}
        height={36}
        sizes="36px"
        className="w-9 h-9 shrink-0 rounded-full object-cover"
        alt={latest.title}
      />

      <div className="text-left">

        <p className="font-architect text-base text-foreground group-hover:text-ink">
          Latest: {latest.title}
        </p>

        <p className="font-handwriting text-lg text-muted-foreground">
          Tap to read →
        </p>

      </div>

    </Link>
  );
}