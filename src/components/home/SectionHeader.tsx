import NotebookSectionHeading, {
  type HeadingVariant,
} from "@/components/utils/NotebookSectionHeading";

interface Props {
  title: string;
  subtitle: string;
  variant?: HeadingVariant;
}

export default function SectionHeader({
  title,
  subtitle,
  variant = "underline",
}: Props) {
  return (
    <div className="mt-6 mb-6">

      <NotebookSectionHeading
        title={title}
        variant={variant}
      />

      {subtitle && (
        <p className="
          font-handwriting
          mt-3 text-xl
          text-muted-foreground
          max-w-2xl
        ">
          {subtitle}
        </p>
      )}

    </div>
  );
}