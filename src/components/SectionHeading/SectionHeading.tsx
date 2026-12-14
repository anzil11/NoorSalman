interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div className={`${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'} ${className}`}>
      <div className={`mb-3 flex items-center gap-3 ${isCentered ? 'justify-center' : 'justify-start'}`}>
        <span className="h-[2px] w-7 bg-[#D93325]" aria-hidden="true" />
        <span
          className={`text-xs font-bold tracking-[0.14em] uppercase ${
            isDark ? 'text-white/80' : 'text-[#14337A]'
          }`}
        >
          {kicker}
        </span>
      </div>
      <h2 className={`heading-section ${isDark ? 'text-white' : 'text-black'}`}>{title}</h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[17px] ${
            isDark ? 'text-white/80' : 'text-[#555555]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
