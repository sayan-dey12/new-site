import type { AIElement } from "@/types/ai-lab";
import Image from "next/image";

export default function AIProjectCoverExpert({
  aiElement,
}: {
  aiElement: AIElement;
}) {
  return (
    <>

      {aiElement.coverImage && (
        <div className="notebook-card p-2 mb-8">

          <div className="
            relative w-full aspect-video
            rounded-md overflow-hidden
            bg-muted/30
          ">

            <Image
              src={aiElement.coverImage}
              alt={aiElement.title || "AI Project cover"}
              fill
              sizes="(max-width: 1023px) 100vw, (max-width: 1279px) 60vw, 760px"
              className="object-contain"
              priority
            />

          </div>

        </div>
      )}

      {aiElement.excerpt && (
        <p className="
          notebook-excerpt
          notebook-excerpt-ai
          font-kalam-hand
          text-lg md:text-xl
          leading-relaxed mb-8
        ">
          {aiElement.excerpt}
        </p>
      )}

    </>
  );
}