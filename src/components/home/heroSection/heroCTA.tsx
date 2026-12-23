import Link from "next/link";
import { Button } from "@/components/ui/button";

import {
  ArrowUpRight,
  BookOpen,
  FlaskConical,
  Mail,
} from "lucide-react";

export default function HeroCTA() {
  return (
    <div className="flex flex-wrap gap-4 pt-2">

      <Button
        asChild
        className="notebook-button bg-primary text-primary-foreground"
      >
        <Link href="/projects">
          View Projects
          <ArrowUpRight />
        </Link>
      </Button>

      <Button
        asChild
        variant="outline"
        className="notebook-button bg-card"
      >
        <Link href="/blogs">
          <BookOpen />
          Read Blogs
        </Link>
      </Button>

      <Button
        asChild
        variant="outline"
        className="notebook-button bg-card"
      >
        <Link href="/ai-lab">
          <FlaskConical />
          AI Lab
        </Link>
      </Button>

      <Button
        asChild
        variant="outline"
        className="notebook-button bg-note text-note-foreground hover:bg-note hover:text-note-foreground"
      >
        <Link href="/connect">
          <Mail />
          Connect With Me
        </Link>
      </Button>

    </div>
  );
}