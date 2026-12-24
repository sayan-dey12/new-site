import BorderModern from "../utils/BorderModern";
import NotebookSectionHeading from "../utils/NotebookSectionHeading";

export default function AboutAI() {
  return (
    <section className="space-y-6 text-center max-w-3xl mx-auto">

      <NotebookSectionHeading
        title="What is AI Lab?"
        variant="underline"
      />

      <div className="
        font-handwriting text-xl
        leading-relaxed text-muted-foreground space-y-4
      ">

        <p>
          AI Lab is where I explore artificial intelligence
          from both engineering and research perspectives.
        </p>

        <p>
          My work ranges from developing custom AI agents and
          retrieval-augmented generation systems to experimenting
          with neural language models and multi-agent architectures.
        </p>

        <p>
          The goal is to move beyond simply consuming AI APIs
          and understand how intelligent systems can be designed,
          implemented, evaluated, and integrated into real-world
          applications.
        </p>

      </div>

      <BorderModern />

    </section>
  );
}