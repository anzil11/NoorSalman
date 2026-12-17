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
      className="relative overflow-hidden border-b border-white/15 bg-black text-white"
    >
      {/* Full Brand Banner Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/assets/logo/noor-hero-bg.png"
          alt=""
          width={1672}
          height={941}
          loading="eager"
          decoding="async"
          className="h-full w-full object-contain object-center opacity-50 select-none md:object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/70" />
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
            <span className="text-xs font-bold tracking-[0.16em] text-white/90 uppercase">
              {COMPANY_INFO.intro.kicker}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-[0.1em] text-white uppercase backdrop-blur-xs">
              <MapPin className="h-3 w-3 text-[#D93325]" aria-hidden="true" />
              <span>Doha, Qatar</span>
            </span>
          </motion.div>

          <motion.h1
            variants={heroTextItem}
            className="heading-hero mx-auto max-w-3xl text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]"
          >
            {COMPANY_INFO.intro.headline}
          </motion.h1>

          <motion.div
            variants={heroTextItem}
            className="mx-auto mt-5 max-w-2xl space-y-3 text-base leading-relaxed text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)] sm:text-[17px]"
          >
            {COMPANY_INFO.intro.paragraphs.map((paragraph, idx) => (
              <p key={paragraph} className={idx === 1 ? 'text-sm text-white/80 sm:text-base' : ''}>
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            variants={heroTextItem}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <AnimatedButton to="/about" variant="primary">
              <span>About Our Company</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AnimatedButton>
            <AnimatedButton to="/products" variant="outline-light">
              <span>Explore {PRODUCTS_CATALOG.length} Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AnimatedButton>
          </motion.div>

          {/* Verified Corporate Facts Strip */}
          <motion.dl
            variants={heroTextItem}
            className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/20 pt-7 sm:gap-8"
          >
            <div>
              <dt className="text-[11px] font-bold tracking-[0.12em] text-white/65 uppercase">
                Catalog Scope
              </dt>
              <dd className="mt-1 text-xl font-extrabold text-white tabular-nums sm:text-2xl">
                {PRODUCTS_CATALOG.length} SKUs
              </dd>
            </div>
            <div className="border-x border-white/15 px-2">
              <dt className="text-[11px] font-bold tracking-[0.12em] text-white/65 uppercase">
                Trade Divisions
              </dt>
              <dd className="mt-1 text-xl font-extrabold text-white tabular-nums sm:text-2xl">
                {divisionCount} Lines
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold tracking-[0.12em] text-white/65 uppercase">
                Logistics Hub
              </dt>
              <dd className="mt-1 text-sm font-extrabold text-white sm:text-base">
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
              className="group flex items-center gap-3.5 rounded-lg border border-white/15 bg-black/65 p-3 backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:border-white/40 hover:bg-[#14337A]/80"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-white p-1.5">
                <OptimizedImage
                  src={item.src}
                  alt={item.alt}
                  sizes="56px"
                  loading="eager"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold tracking-[0.12em] text-white/75 uppercase">
                  {item.division}
                </p>
                <p className="mt-0.5 truncate text-xs font-bold text-white">{item.label}</p>
              </div>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 text-white/65 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#D93325]"
                aria-hidden="true"
              />
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
