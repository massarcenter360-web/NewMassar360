export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-gold uppercase">
        <span aria-hidden="true" className="h-px w-10 bg-gold" />
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-3xl leading-snug font-bold text-balance text-navy sm:text-4xl sm:leading-snug">
        {title}
      </h2>
    </div>
  );
}
