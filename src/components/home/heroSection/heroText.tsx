export default function HeroText() {
  return (
    <div className="space-y-6">

      <p className="font-architect text-ink text-lg">
        Software Engineer • AI & Systems
      </p>

      <div className="space-y-2">

        <h1 className="font-architect text-4xl md:text-5xl leading-none text-foreground">
          <span className="sketch-underline">
            Sayan Dey
          </span>
        </h1>

        <p className="font-architect text-2xl md:text-3xl font-normal leading-tight text-muted-foreground">
          Building intelligent software and scalable systems.
        </p>

      </div>

      <p className="
        font-patrick-hand text-lg md:text-2xl
        text-muted-foreground max-w-xl leading-relaxed
      ">
        I design and build full-stack applications, custom AI
        platforms, and backend systems — combining practical
        software engineering, applied AI research, and system
        design to solve real-world problems.
      </p>

      <div className="
        flex items-center flex-wrap gap-3
        font-handwriting text-lg
      ">

        <span className="pencil-badge text-ink-green bg-ink-green/10 px-3 py-1">
          Open to Work
        </span>

        <span className="text-muted-foreground">
          Final-year CSE student • Class of 2027
        </span>

      </div>

    </div>
  );
}