interface Props {
  title: string;
  subtitle: string;
}

export default function SectionHeader({
  title,
  subtitle,
}: Props) {
  return (
    <div className="mt-6">

      <h2 className="font-architect text-2xl sm:text-3xl text-foreground">
        <span className="sketch-underline">
          {title}
        </span>
      </h2>

      {subtitle && (
        <p className="font-handwriting mt-2 mb-4 text-xl text-muted-foreground max-w-2xl">
          {subtitle}
        </p>
      )}

    </div>
  );
}