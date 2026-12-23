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
        variant="default"
        className="notebook-button"
      >
        <Link href="/projects">
          View Projects
          <ArrowUpRight />
        </Link>
      </Button>

      <Button
        asChild
        variant="outline"
        className="notebook-button"
      >
        <Link href="/blogs">
          <BookOpen />
          Read Blogs
        </Link>
      </Button>

      <Button
        asChild
        variant="outline"
        className="notebook-button"
      >
        <Link href="/ai-lab">
          <FlaskConical />
          AI Lab
        </Link>
      </Button>

      <Button
        asChild
        variant="note"
        className="notebook-button"
      >
        <Link href="/connect">
          <Mail />
          Connect With Me
        </Link>
      </Button>

    </div>
  );
}