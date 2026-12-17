import { ArrowRight, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { heroStaggerContainer, heroTextItem } from '../../animations/motionVariants';
import { COMPANY_INFO } from '../../data/company';
import { PRODUCT_CATEGORIES, PRODUCTS_CATALOG } from '../../data/products';
import { AnimatedButton } from '../Buttons/AnimatedButton';
import { OptimizedImage } from '../Media/OptimizedImage';

export function AboutHero() {
  const showcaseItems = COMPANY_INFO.introShowcaseImages;
  const divisionCount = PRODUCT_CATEGORIES.filter((cat) => cat.id !== 'all').length;

  return (
    <section
      aria-label="About Noor Salman Trading"
      className="relative overflow-hidden border-b border-[#E5E7EB] bg-white text-black"
    >
      {/* Centered Full Brand Logo & Subtle Architectural Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-0 h-1 w-32 bg-[#D93325] lg:w-44" />
        <div className="absolute inset-0 bg-radial from-[#14337A]/[0.03] via-transparent to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(20,51,122,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,51,122,0.035) 1px, transparent 1px)',
            backgroundSize: '84px 84px',
          }}
        />
        {/* Full Centered Logo — 100% Unclipped & Visible */}
        <div className="absolute inset-0 flex items-center justify-center px-4 pb-10 sm:px-8 lg:pb-16">
          <img
            src="/assets/logo/noor-logo-light-bg.png"
            alt=""
            width={1028}
            height={394}
            loading="eager"
            decoding="async"
            className="w-[92%] max-w-[780px] object-contain opacity-[0.15] select-none sm:w-[82%] md:w-[74%]"
          />
        </div>
      </div>

      <div className="corporate-container relative z-10 py-14 sm:py-18 lg:py-22">
        {/* Centered Editorial Content */}
        <motion.div
          variants={heroStaggerContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div
            variants={heroTextItem}
            className="mb-5 flex flex-wrap items-center justify-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#D93325]" aria-hidden="true" />
            <span className="text-xs font-bold tracking-[0.16em] text-[#14337A] uppercase">
              {COMPANY_INFO.intro.kicker}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white/85 px-3 py-1 text-[11px] font-bold tracking-[0.1em] text-[#14337A] uppercase backdrop-blur-xs">
              <MapPin className="h-3 w-3 text-[#D93325]" aria-hidden="true" />
              <span>Doha, Qatar</span>
            </span>
          </motion.div>

          <motion.h1 variants={heroTextItem} className="heading-hero mx-auto max-w-3xl text-black">
            {COMPANY_INFO.intro.headline}
          </motion.h1>

          <motion.div
            variants={heroTextItem}
            className="mx-auto mt-5 max-w-2xl space-y-3 text-base leading-relaxed text-[#374151] sm:text-[17px]"
          >
            {COMPANY_INFO.intro.paragraphs.map((paragraph, idx) => (
              <p key={paragraph} className={idx === 1 ? 'text-sm text-[#4B5563] sm:text-base' : ''}>
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            variants={heroTextItem}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <AnimatedButton to="/about" variant="navy">
              <span>About Our Company</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AnimatedButton>
            <AnimatedButton to="/products" variant="secondary">
              <span>Explore {PRODUCTS_CATALOG.length} Products</span>
              <ArrowRight className="h-4 w-4 text-[#D93325]" aria-hidden="true" />
            </AnimatedButton>
          </motion.div>

          {/* Verified Corporate Facts Strip */}
          <motion.dl
            variants={heroTextItem}
            className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-4 border-t border-[#E5E7EB]/90 pt-7 sm:gap-8"
          >
            <div>
              <dt className="text-[11px] font-bold tracking-[0.12em] text-[#555555] uppercase">
                Catalog Scope
              </dt>
              <dd className="mt-1 text-xl font-extrabold text-[#14337A] tabular-nums sm:text-2xl">
                {PRODUCTS_CATALOG.length} SKUs
              </dd>
            </div>
            <div className="border-x border-[#E5E7EB]/80 px-2">
              <dt className="text-[11px] font-bold tracking-[0.12em] text-[#555555] uppercase">
                Trade Divisions
              </dt>
              <dd className="mt-1 text-xl font-extrabold text-[#14337A] tabular-nums sm:text-2xl">
                {divisionCount} Lines
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-[0.12em] text-[#555555] uppercase">
                Logistics Hub
              </dt>
              <dd className="mt-1 text-sm font-extrabold text-black sm:text-base">
                GWC Bu Sulba
              </dd>
            </div>
          </motion.dl>
        </motion.div>

        {/* Bottom Featured Product Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {showcaseItems.map((item) => (
            <Link
              key={item.src}
              to={item.to}
              className="group flex items-center gap-3.5 rounded-lg border border-[#E5E7EB] bg-white/85 p-3 backdrop-blur-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-[#14337A]/40 hover:bg-white hover:shadow-[0_10px_24px_rgba(20,51,122,0.08)]"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] bg-[#F5F7FA] p-1.5">
                <OptimizedImage
                  src={item.src}
                  alt={item.alt}
                  sizes="56px"
                  loading="eager"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold tracking-[0.12em] text-[#14337A] uppercase">
                  {item.division}
                </p>
                <p className="mt-0.5 truncate text-xs font-bold text-black group-hover:text-[#14337A]">
                  {item.label}
                </p>
              </div>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 text-[#555555] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#D93325]"
                aria-hidden="true"
              />
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
