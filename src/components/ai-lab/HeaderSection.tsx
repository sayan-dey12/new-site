import NotebookPageHeader from "@/components/utils/NotebookPageHeader";
import { Badge } from "@/components/ui/badge";

export default function HeroAI() {
  return (
    <NotebookPageHeader
      title="AI Lab"
      description="A creative workspace where I explore intelligent agents, LLM-powered tools, automation, and experimental AI systems."
      variant="green"
    >

      {["AI Agents", "LLM Tools", "Experiments", "Research"].map(
        (category) => (
          <Badge
            key={category}
            variant="outline"
            className="pencil-badge font-mono bg-card text-foreground font-normal"
          >
            {category}
          </Badge>
        )
      )}

    </NotebookPageHeader>
  );
}