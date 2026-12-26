interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  description?: string;
  as?: "h1" | "h2" | "h3";
}

/** Shared width and spacing, so every section lines up on the same edges. */
export const sectionShell = "relative mx-auto w-full max-w-5xl px-4 py-10 select-text sm:px-8 sm:py-14";

export default function SectionHeading({ title, eyebrow, description, as: Tag = "h2" }: SectionHeadingProps) {
  return (
    <div className="mb-8 max-w-2xl sm:mb-10">
      {eyebrow && (
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">{eyebrow}</p>
      )}
      <Tag className={`font-display font-bold leading-[1.05] tracking-tight text-balance text-white ${Tag === "h3" ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"}`}>
        {title}
      </Tag>
      {description && <p className="mt-4 font-sidebar text-base leading-7 text-neutral-300">{description}</p>}
    </div>
  );
}
