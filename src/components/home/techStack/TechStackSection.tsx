import SectionHeader from "../SectionHeader";
import StackGroup from "./StackGroup";
import { techStack } from "./stackData";
import { cn } from "@/lib/utils";

interface Props {
  title?: string;
  embedded?: boolean;
}

export default function TechStackSection({
  title = "Engineering Toolkit",
  embedded = false,
}: Props) {
  return (
    <section className="pb-6">

      <div
        className={cn(
          !embedded && "max-w-6xl mx-auto px-5"
        )}
      >

        <SectionHeader
          title={title}
          subtitle="The languages, frameworks, infrastructure, and engineering practices behind the systems I build."
          variant="underline"
        />

        <div className="grid gap-6 md:grid-cols-2">

          {techStack.map((stack) => (
            <StackGroup
              key={stack.category}
              {...stack}
            />
          ))}

        </div>

      </div>

    </section>
  );
}