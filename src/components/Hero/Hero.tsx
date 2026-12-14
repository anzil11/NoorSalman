import { motion } from 'motion/react';
import { heroStaggerContainer, heroTextItem } from '../../animations/motionVariants';
import type { BreadcrumbEntry } from '../../seo/seoConfig';
import { Breadcrumbs } from '../Breadcrumbs/Breadcrumbs';
import { OptimizedImage } from '../Media/OptimizedImage';

interface ShowcaseImageItem {
  src: string;
  alt: string;
  label?: string;
}

interface InnerHeroProps {
  kicker: string;
  headline: string;
  description: string;
  image?: string;
  imageAlt?: string;
  showcaseImages?: readonly ShowcaseImageItem[];
  variant?: 'navy-image' | 'light-clean';
  breadcrumbs?: BreadcrumbEntry[];
}

export function InnerHero({
  kicker,
  headline,
  description,
  image,
  imageAlt = '',
  showcaseImages,
  variant = 'navy-image',
  breadcrumbs,
}: InnerHeroProps) {
  const featuredImage = image ?? showcaseImages?.[0]?.src;
  const featuredAlt = imageAlt || showcaseImages?.[0]?.alt || '';

  if (variant === 'light-clean') {
    return (
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-white py-14 sm:py-18 lg:py-22">
        <div className="corporate-container relative">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <motion.div
              variants={heroStaggerContainer}
              initial="hidden"
              animate="visible"
              className={featuredImage ? 'lg:col-span-7' : 'max-w-3xl lg:col-span-12'}
            >
              {breadcrumbs && breadcrumbs.length > 1 && (
                <motion.div variants={heroTextItem} className="mb-5">
                  <Breadcrumbs items={breadcrumbs} tone="dark" />
                </motion.div>
              )}
              <motion.div variants={heroTextItem} className="mb-4 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#D93325]" aria-hidden="true" />
                <span className="text-xs font-bold tracking-[0.14em] text-[#14337A] uppercase">
                  {kicker}
                </span>
              </motion.div>
              <motion.h1 variants={heroTextItem} className="heading-hero text-black">
                {headline}
              </motion.h1>
              <motion.p
                variants={heroTextItem}
                className="mt-5 max-w-2xl text-base leading-relaxed text-[#555555] sm:text-lg"
              >
                {description}
              </motion.p>
            </motion.div>

            {featuredImage && (
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full">
                  <div className="absolute inset-2 flex items-center justify-center">
                    <OptimizedImage
                      src={featuredImage}
                      alt={featuredAlt}
                      sizes="(max-width: 1024px) 100vw, 440px"
                      loading="eager"
                      fetchPriority="high"
                      className="h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(20,51,122,0.12)]"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#14337A] py-16 text-white sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0E2458] via-[#14337A] to-[#0B1D47]"
      />
      <div className="corporate-container relative">
        <motion.div
          variants={heroStaggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {breadcrumbs && breadcrumbs.length > 1 && (
            <motion.div variants={heroTextItem} className="mb-5">
              <Breadcrumbs items={breadcrumbs} tone="light" />
            </motion.div>
          )}
          <motion.div variants={heroTextItem} className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#D93325]" aria-hidden="true" />
            <span className="text-xs font-bold tracking-[0.14em] text-white/85 uppercase">
              {kicker}
            </span>
          </motion.div>
          <motion.h1 variants={heroTextItem} className="heading-hero text-white">
            {headline}
          </motion.h1>
          <motion.p
            variants={heroTextItem}
            className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            {description}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
