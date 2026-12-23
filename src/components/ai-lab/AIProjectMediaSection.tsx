import type { AIElement } from "@/types/ai-lab";
import MediaGallery from "@/components/utils/MediaGallery";

export default function AIProjectMediaSection({
  aiElement,
}: {
  aiElement: AIElement;
}) {
  if (!aiElement.images?.length) return null;

  return (
    <MediaGallery
      title={aiElement.title}
      images={aiElement.images}
    />
  );
}