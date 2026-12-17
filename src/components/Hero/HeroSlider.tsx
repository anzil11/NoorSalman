import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CORPORATE_EASE } from '../../animations/motionVariants';
import { COMPANY_INFO } from '../../data/company';
import { AnimatedButton } from '../Buttons/AnimatedButton';
import { OptimizedImage } from '../Media/OptimizedImage';

const SLIDE_DURATION_MS = 4500;

interface HeroSliderProps {
  headingAs?: 'h1' | 'h2';
}

export function HeroSlider({ headingAs = 'h2' }: HeroSliderProps) {
  const HeadingTag = headingAs;
  const slides = COMPANY_INFO.heroSlides;
  const hasVideo = Boolean(COMPANY_INFO.heroVideoUrl);

  const [[activeIndex, direction], setSlideState] = useState<[number, number]>([0, 1]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentSlide = slides[activeIndex] ?? slides[0];
  const showingVideo = hasVideo && !videoError;

  const goToNext = useCallback(() => {
    setSlideState(([prev]) => [(prev + 1) % slides.length, 1]);
  }, [slides.length]);

  const goToPrev = useCallback(() => {
    setSlideState(([prev]) => [(prev - 1 + slides.length) % slides.length, -1]);
  }, [slides.length]);

  const goToIndex = (targetIdx: number) => {
    setSlideState(([prev]) => [targetIdx, targetIdx >= prev ? 1 : -1]);
  };

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setSlideState(([prev]) => [(prev + 1) % slides.length, 1]);
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isPlaying, slides.length, activeIndex]);

  const togglePlayback = () => {
    const nextState = !isPlaying;
    setIsPlaying(nextState);
    if (showingVideo && videoRef.current) {
      if (nextState) {
        void videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  };

  return (
    <section
      aria-label="Featured Highlights"
      className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0E2458] via-[#14337A] to-[#0B1D47] text-white"
    >
      {/* Subtle Architectural Accent Geometry */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {showingVideo && (
          <video
            ref={videoRef}
            src={COMPANY_INFO.heroVideoUrl}
            poster={currentSlide.image}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setVideoError(true)}
            className="h-full w-full object-cover opacity-20"
          />
        )}
        <div className="absolute top-0 left-0 h-1 w-32 bg-[#D93325] lg:w-44" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '84px 84px',
          }}
        />
      </div>

      {/* Main Split Content: Navy Editorial Left + Transparent Product Cutout Right (Zero White Panel) */}
      <div className="corporate-container relative z-10 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={currentSlide.id}
                custom={direction}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: CORPORATE_EASE }}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-[2px] w-8 bg-[#D93325]" aria-hidden="true" />
                  <span className="text-xs font-bold tracking-[0.16em] text-white/85 uppercase">
                    {currentSlide.kicker}
                  </span>
                </div>

                <HeadingTag
                  className={
                    headingAs === 'h1'
                      ? 'heading-hero text-white'
                      : 'heading-section text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]'
                  }
                >
                  {currentSlide.headline}
                </HeadingTag>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                  {currentSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <AnimatedButton to={currentSlide.categoryUrl ?? '/products'} variant="primary">
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </AnimatedButton>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/30 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-white hover:bg-white hover:text-[#14337A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact Us
              </Link>
            </div>

            {/* Companion Division Highlights */}
            {currentSlide.companions && currentSlide.companions.length > 0 && (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${currentSlide.id}-companions`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: CORPORATE_EASE }}
                  className="mt-8 grid max-w-xl grid-cols-1 gap-3 border-t border-white/15 pt-6 sm:grid-cols-2"
                >
                  {currentSlide.companions.map((companion) => (
                    <Link
                      key={companion.label}
                      to={currentSlide.categoryUrl ?? '/products'}
                      className="group flex items-center gap-3 rounded-lg border border-white/15 bg-white/[0.06] p-2.5 transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.11]"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-white/95 p-1.5">
                        <OptimizedImage
                          src={companion.image}
                          alt={companion.alt}
                          sizes="48px"
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold tracking-[0.12em] text-white/65 uppercase">
                          In This Line
                        </p>
                        <p className="truncate text-xs font-semibold text-white group-hover:text-white">
                          {companion.label}
                        </p>
                      </div>
                    </Link>
                  ))}
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Right Borderless Transparent Product Cutout Stage */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={currentSlide.id}
                custom={direction}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.32, ease: CORPORATE_EASE }}
                className="relative flex flex-col items-center"
              >
                {/* Soft Studio Spotlight Glow Directly Behind Cutout */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-4 bottom-12 rounded-full bg-radial from-white/[0.16] via-white/[0.04] to-transparent blur-2xl"
                />

                <div className="relative aspect-[4/3] w-full max-w-[540px]">
                  <OptimizedImage
                    src={currentSlide.image}
                    alt={currentSlide.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 540px"
                    loading="eager"
                    fetchPriority="auto"
                    className="h-full w-full object-contain drop-shadow-[0_22px_36px_rgba(4,12,34,0.45)]"
                  />
                </div>

                {/* Clean Product Identification Bar Over Navy */}
                <div className="mt-4 flex w-full max-w-[540px] flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.14em] text-white/70 uppercase">
                      {currentSlide.divisionTag}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white sm:text-base">
                      {currentSlide.productTitle}
                    </p>
                  </div>
                  <Link
                    to={currentSlide.categoryUrl ?? '/products'}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:text-[#D93325]"
                  >
                    <span>View Division</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#D93325]" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Slider Control Strip */}
      <div className="relative z-10 border-t border-white/10 bg-[#0B1D47]/90">
        <div className="corporate-container flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center">
          <div className="grid grid-cols-3 gap-4 sm:flex sm:items-center sm:gap-8">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`View slide ${slide.index}: ${slide.caption}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="group relative pb-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
                    <span
                      className={`tabular-nums ${
                        isActive ? 'text-[#D93325]' : 'text-white/60'
                      }`}
                    >
                      {slide.index}
                    </span>
                    <span
                      className={`hidden whitespace-nowrap transition-colors sm:inline ${
                        isActive ? 'text-white' : 'text-white/70 group-hover:text-white'
                      }`}
                    >
                      {slide.caption}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-white/20"
                  />

                  {isActive && (
                    <motion.span
                      key={`${slide.id}-${activeIndex}-${isPlaying ? 'run' : 'pause'}`}
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isPlaying ? 1 : 0.35 }}
                      transition={{
                        duration: isPlaying ? SLIDE_DURATION_MS / 1000 : 0.2,
                        ease: 'linear',
                      }}
                      className="absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#D93325]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? 'Pause automatic slider' : 'Play automatic slider'}
              className="flex h-9 w-9 items-center justify-center rounded-md border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#14337A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#14337A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#14337A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
