import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ViewAllButtonProps {
  href: string;
  label: string;
}

export default function ViewAllButton({
  href,
  label,
}: ViewAllButtonProps) {
  return (
    <div className="flex justify-center mt-10">

      <Button
        asChild
        variant="outline"
        className="notebook-button px-6"
      >

        <Link href={href}>
          {label}
          <ArrowRight className="size-4" />
        </Link>

      </Button>

    </div>
  );
}