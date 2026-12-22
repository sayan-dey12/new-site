import BorderModern from "../utils/BorderModern";

export default function AboutAI(){
    return(
        <section className="space-y-6 text-center max-w-3xl mx-auto">
            <h2 className="font-architect text-3xl font-semibold">What is AI Lab?</h2>

            <p className="font-handwriting text-xl text-muted-foreground">
            AI Lab is my experimental space where I build and test
            AI-powered systems. I explore large language models,
            autonomous agents, and developer tools that automate
            workflows and enhance productivity.
            </p>
            <BorderModern/>
      </section>
    )
}