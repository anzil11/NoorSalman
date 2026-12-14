import { ArrowRight } from 'lucide-react';
import { AnimatedButton } from '../Buttons/AnimatedButton';
import { MotionBlock, MotionSection } from '../Motion/SectionReveal';

interface CTASectionProps {
  kicker?: string;
  headline: string;
  description?: string;
  buttonLabel: string;
  buttonTo: string;
  variant?: 'white-accent' | 'navy-full';
}

export function CTASection({
  kicker = 'Business Inquiries',
  headline,
  description,
  buttonLabel,
  buttonTo,
  variant = 'white-accent',
}: CTASectionProps) {
  if (variant === 'navy-full') {
    return (
      <MotionSection className="relative overflow-hidden bg-[#14337A] py-16 text-white sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full border border-white/10"
        />
        <div className="corporate-container relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <MotionBlock variant="left" className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#D93325]" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.14em] text-white/80 uppercase">
                {kicker}
              </span>
            </div>
            <h2 className="heading-section text-white">{headline}</h2>
            {description && (
              <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-[17px]">
                {description}
              </p>
            )}
          </MotionBlock>
          <MotionBlock variant="right" className="shrink-0">
            <AnimatedButton to={buttonTo} variant="primary">
              <span>{buttonLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AnimatedButton>
          </MotionBlock>
        </div>
      </MotionSection>
    );
  }

  return (
    <MotionSection className="border-t border-[#E5E7EB] bg-white py-16 sm:py-20 lg:py-24">
      <div className="corporate-container">
        <div className="flex flex-col items-start justify-between gap-8 rounded-md border border-[#E5E7EB] bg-[#F5F7FA] p-8 sm:p-12 lg:flex-row lg:items-center lg:p-14">
          <MotionBlock variant="left" className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#D93325]" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.14em] text-[#14337A] uppercase">
                {kicker}
              </span>
            </div>
            <h2 className="heading-section text-black">{headline}</h2>
            {description && (
              <p className="mt-3 text-base leading-relaxed text-[#555555]">{description}</p>
            )}
          </MotionBlock>
          <MotionBlock variant="right" className="shrink-0">
            <AnimatedButton to={buttonTo} variant="primary">
              <span>{buttonLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AnimatedButton>
          </MotionBlock>
        </div>
      </div>
    </MotionSection>
  );
}
