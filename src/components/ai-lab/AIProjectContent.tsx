import type { AIElement } from "@/types/ai-lab";
import MarkdownContent from "@/components/markdown/MarkdownContent";

export default function AIProjectContent({
  aiElement,
}: {
  aiElement: AIElement;
}) {
  return (
    <MarkdownContent content={aiElement.description} />
  );
}