import { ArrowRight, Award, CheckSquare, Compass, Shield, Target, Users } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CTASection } from '../components/CTA/CTASection';
import { InnerHero } from '../components/Hero/Hero';
import { OptimizedImage } from '../components/Media/OptimizedImage';
import {
  MotionBlock,
  MotionRule,
  MotionSection,
  MotionStaggerGrid,
  MotionStaggerItem,
} from '../components/Motion/SectionReveal';
import { PageTransition } from '../components/PageTransition/PageTransition';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import { COMPANY_INFO } from '../data/company';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { SEO } from '../seo/SEO';
import { ROUTE_SEO_META } from '../seo/seoConfig';

function ValueIcon({ id }: { id: string }) {
  const props = { className: 'h-6 w-6 text-[#14337A]', 'aria-hidden': true as const };
  switch (id) {
    case 'integrity':
      return <Shield {...props} />;
    case 'quality':
      return <Award {...props} />;
    case 'reliability':
      return <CheckSquare {...props} />;
    default:
      return <Users {...props} />;
  }
}

export default function About() {
  const scrollScopeRef = useScrollAnimation('about');

  const seoMeta = ROUTE_SEO_META['/about'];

  return (
    <PageTransition>
      <SEO meta={seoMeta} />

      <div ref={scrollScopeRef}>
        {/* SECTION 01 – INNER HERO */}
        <InnerHero
          variant="light-clean"
          kicker="Who We Are"
          headline={COMPANY_INFO.aboutPage.heroHeadline}
          description={COMPANY_INFO.aboutPage.heroDescription}
          image={COMPANY_INFO.aboutShowcaseImages[0].src}
          imageAlt={COMPANY_INFO.aboutShowcaseImages[0].alt}
          breadcrumbs={seoMeta.breadcrumbs}
        />

        {/* SECTION 02 – COMPANY OVERVIEW */}
        <MotionSection className="bg-white py-16 sm:py-22 lg:py-28">
          <div className="corporate-container">
            <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
              <MotionBlock variant="image" className="lg:col-span-6">
                <div className="flex h-full flex-col justify-between rounded-md border border-[#E5E7EB] bg-[#F5F7FA] p-6 sm:p-8">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <div className="absolute inset-4 flex items-center justify-center">
                      <OptimizedImage
                        src={COMPANY_INFO.whyShowcaseImages[2].src}
                        alt={COMPANY_INFO.whyShowcaseImages[2].alt}
                        sizes="(max-width: 1024px) 100vw, 520px"
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#E5E7EB] pt-4">
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.14em] text-[#14337A] uppercase">
                        {COMPANY_INFO.whyShowcaseImages[2].division}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-black">
                        {COMPANY_INFO.whyShowcaseImages[2].label}
                      </p>
                    </div>
                    <Link
                      to={COMPANY_INFO.whyShowcaseImages[2].to}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D93325] whitespace-nowrap shrink-0 transition-colors hover:text-[#14337A]"
                    >
                      <span>View Lighting</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </MotionBlock>

              <MotionBlock variant="right" className="flex flex-col justify-center lg:col-span-6">
                <SectionHeading
                  kicker="Company Overview"
                  title={COMPANY_INFO.aboutPage.overviewHeading}
                />

                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#555555]">
                  {COMPANY_INFO.aboutPage.overviewParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                <div className="mt-8">
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#14337A] transition-colors hover:text-[#D93325]"
                  >
                    <span>Explore Our Trading Product Categories</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </MotionBlock>
            </div>
          </div>
        </MotionSection>

        {/* SECTION 03 & 04 – OUR MISSION & OUR VISION */}
        <MotionSection className="border-y border-[#E5E7EB] bg-[#F5F7FA] py-16 sm:py-20 lg:py-24">
          <div className="corporate-container">
            <MotionStaggerGrid className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {/* Section 03: Our Mission Card (Navy Blue) */}
              <MotionStaggerItem>
                <article className="flex h-full flex-col justify-between rounded-md bg-[#14337A] p-8 text-white sm:p-10 lg:p-12">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="h-[2px] w-7 bg-[#D93325]" aria-hidden="true" />
                        <span className="text-xs font-bold tracking-[0.14em] text-white/80 uppercase">
                          Direction
                        </span>
                      </div>
                      <Target className="h-6 w-6 text-white/80" aria-hidden="true" />
                    </div>
                    <h2 className="mt-6 text-2xl font-extrabold text-white sm:text-3xl">
                      {COMPANY_INFO.aboutPage.mission.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                      {COMPANY_INFO.aboutPage.mission.statement}
                    </p>
                  </div>
                  <div className="mt-8 h-px w-full bg-white/15" aria-hidden="true" />
                </article>
              </MotionStaggerItem>

              {/* Section 04: Our Vision Card */}
              <MotionStaggerItem>
                <article className="flex h-full flex-col justify-between rounded-md border border-[#E5E7EB] bg-white p-8 text-black sm:p-10 lg:p-12">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="h-[2px] w-7 bg-[#D93325]" aria-hidden="true" />
                        <span className="text-xs font-bold tracking-[0.14em] text-[#14337A] uppercase">
                          Aspiration
                        </span>
                      </div>
                      <Compass className="h-6 w-6 text-[#14337A]" aria-hidden="true" />
                    </div>
                    <h2 className="mt-6 text-2xl font-extrabold text-black sm:text-3xl">
                      {COMPANY_INFO.aboutPage.vision.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#555555] sm:text-lg">
                      {COMPANY_INFO.aboutPage.vision.statement}
                    </p>
                  </div>
                  <div className="mt-8 h-px w-full bg-[#E5E7EB]" aria-hidden="true" />
                </article>
              </MotionStaggerItem>
            </MotionStaggerGrid>
          </div>
        </MotionSection>

        {/* SECTION 05 – CORE VALUES */}
        <MotionSection className="bg-white py-16 sm:py-22 lg:py-28">
          <div className="corporate-container">
            <MotionBlock variant="up">
              <SectionHeading
                kicker="Core Values"
                title="The standards behind every partnership."
                description="Our business conduct is anchored in four enduring principles that shape how we serve clients and represent suppliers."
              />
            </MotionBlock>

            <MotionStaggerGrid className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {COMPANY_INFO.aboutPage.values.map((val) => (
                <MotionStaggerItem key={val.id}>
                  <div className="group flex h-full flex-col justify-between rounded-md border border-[#E5E7EB] bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#14337A]/35 hover:shadow-[0_12px_30px_rgba(20,51,122,0.07)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#E5E7EB] bg-[#F5F7FA] transition-colors group-hover:border-[#14337A]">
                          <ValueIcon id={val.id} />
                        </div>
                        <span className="text-xs font-extrabold tracking-widest text-[#D93325] tabular-nums">
                          {val.number}
                        </span>
                      </div>
                      <h3 className="heading-card mt-6 text-black">{val.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                        {val.description}
                      </p>
                    </div>
                  </div>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGrid>
          </div>
        </MotionSection>

        {/* SECTION 06 – OUR APPROACH */}
        <MotionSection className="border-t border-[#E5E7EB] bg-[#F5F7FA] py-16 sm:py-22 lg:py-28">
          <div className="corporate-container">
            <MotionBlock variant="up">
              <SectionHeading
                kicker="Our Approach"
                title="A structured workflow built for clarity and continuity."
                description="From initial requirement review to recurring commercial supply, our process prioritizes practical precision."
              />
            </MotionBlock>

            <MotionRule className="mt-10 h-[2px] w-full bg-[#14337A]/20" />

            <MotionStaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {COMPANY_INFO.aboutPage.approach.map((step) => (
                <MotionStaggerItem key={step.number}>
                  <div className="h-full rounded-md border border-[#E5E7EB] bg-white p-7">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-extrabold text-[#14337A] tabular-nums">
                        {step.number}
                      </span>
                      <span className="h-[2px] flex-1 bg-[#E5E7EB]" aria-hidden="true" />
                    </div>
                    <h3 className="heading-card mt-5 text-black">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                      {step.description}
                    </p>
                  </div>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGrid>
          </div>
        </MotionSection>

        {/* SECTION 07 – CTA */}
        <CTASection
          variant="white-accent"
          kicker="Collaborate With Us"
          headline="Let's Grow Together."
          description="Speak with our team to explore product sourcing or long-term commercial trading opportunities."
          buttonLabel="Contact Us"
          buttonTo="/contact"
        />
      </div>
    </PageTransition>
  );
}
