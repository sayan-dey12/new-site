import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Github, ArrowDown } from "lucide-react";

export default function ButtonsAI() {
  return (
    <div className="flex flex-wrap justify-center gap-4">

      <Button
        asChild
        variant="default"
        className="notebook-button"
      >
        <a href="#experiments">
          Explore Experiments
          <ArrowDown />
        </a>
      </Button>

      <Button
        asChild
        variant="outline"
        className="notebook-button"
      >
        <Link
          href="https://github.com/sayan-dey12"
          target="_blank"
          rel="noopener noreferrer"
        >
          View GitHub
          <Github />
        </Link>
      </Button>

    </div>
  );
}