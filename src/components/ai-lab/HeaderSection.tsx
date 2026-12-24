import NotebookPageHeader from "@/components/utils/NotebookPageHeader";
import { Badge } from "@/components/ui/badge";

const categories = [
  "Agentic AI",
  "RAG Systems",
  "LLM Engineering",
  "Applied Research",
  "AI Infrastructure",
];

export default function HeroAI() {
  return (
    <NotebookPageHeader
      title="AI Lab"
      description="My engineering and research workspace for building intelligent systems, developing AI agents, exploring language models, and designing custom AI infrastructure."
      variant="green"
    >

      {categories.map((category) => (
        <Badge
          key={category}
          variant="outline"
          className="pencil-badge font-mono bg-card text-foreground font-normal"
        >
          {category}
        </Badge>
      ))}

    </NotebookPageHeader>
  );
}