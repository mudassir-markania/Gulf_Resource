interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  centered = false,
  className = '',
}: SectionHeadingProps) {
  return (
    <div
      className={`${centered ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}
    >
      {kicker && (
        <div
          className={`flex items-center gap-3 mb-3 ${
            centered ? 'justify-center' : ''
          }`}
        >
          <span
            className="inline-block h-0.5 w-8 bg-accent-orange shrink-0"
            aria-hidden="true"
          />
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
            {kicker}
          </span>
        </div>
      )}
      <h2 className="font-headline text-[1.75rem] sm:text-[2.25rem] font-bold leading-tight tracking-[-0.02em] text-on-surface text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-[15px] sm:text-[17px] leading-relaxed text-on-surface-variant">
          {description}
        </p>
      )}
    </div>
  );
}
