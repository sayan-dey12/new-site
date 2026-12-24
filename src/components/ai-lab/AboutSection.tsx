import BorderModern from "../utils/BorderModern";
import NotebookSectionHeading from "../utils/NotebookSectionHeading";

export default function AboutAI() {
  return (
    <section className="space-y-6 text-center max-w-3xl mx-auto">

      <NotebookSectionHeading
        title="What is AI Lab?"
        variant="underline"
      />

      <p className="
        font-handwriting
        text-xl
        leading-relaxed
        text-muted-foreground
      ">
        AI Lab is my experimental space where I build and test
        AI-powered systems. I explore large language models,
        autonomous agents, and developer tools that automate
        workflows and enhance productivity.
      </p>

      <BorderModern />

    </section>
  );
}