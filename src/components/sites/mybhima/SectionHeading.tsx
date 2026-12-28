interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  barSvg?: string;
  className?: string;
}

export function SectionHeading({
  title,
  eyebrow,
  subtitle,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`flex flex-col items-center text-center mb-8 md:mb-10 ${className}`}>
      {eyebrow && (
        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B8882D]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-sans text-[24px] sm:text-[34px] lg:text-[40px] font-semibold tracking-[-0.02em] leading-[1.15] text-[#0A0A0A]">
        {title}
      </h2>
      <div className="mt-3 flex items-center justify-center gap-3 w-48 sm:w-64" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C69B3A]" />
        <span className="h-2 w-2 rotate-45 border border-[#C69B3A] bg-[#FBF8F3]" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C69B3A]" />
      </div>
      {subtitle && (
        <p className="mt-2.5 max-w-[540px] text-[13px] sm:text-[15px] text-[#6B5B4E] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
