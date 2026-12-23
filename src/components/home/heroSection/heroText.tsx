export default function HeroText() {
  return (
    <div className="space-y-6">
      <p className="font-architect text-ink text-lg">
        Full-Stack Developer • AI & Systems
      </p>

      <div className="space-y-2">
        <h1 className="font-architect text-5xl md:text-7xl leading-none text-foreground">
          <span className="sketch-underline">
            Sayan Dey
          </span>
        </h1>

        <p className="font-architect text-3xl md:text-5xl font-normal leading-tight text-muted-foreground">
          Building scalable systems & AI applications
        </p>
      </div>

      <p className="font-patrick-hand text-lg md:text-2xl text-muted-foreground max-w-lg leading-relaxed">
        I build real-world applications using MERN, Next.js,
        and modern AI tools — focusing on backend systems,
        agent-based workflows, and real-time features.
      </p>
    </div>
  );
}