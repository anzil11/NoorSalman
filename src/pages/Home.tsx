import { ArrowRight, Globe, Handshake, ShieldCheck, Users } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatedButton } from '../components/Buttons/AnimatedButton';
import { CTASection } from '../components/CTA/CTASection';
import { HeroSlider } from '../components/Hero/HeroSlider';
import {
  MotionBlock,
  MotionSection,
  MotionStaggerGrid,
  MotionStaggerItem,
} from '../components/Motion/SectionReveal';
import { PageTransition } from '../components/PageTransition/PageTransition';
import { ProductGrid } from '../components/ProductGrid/ProductGrid';
import { ProductModal } from '../components/ProductModal/ProductModal';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import { OptimizedImage } from '../components/Media/OptimizedImage';
import { COMPANY_INFO, type HighlightItem } from '../data/company';
import { PRODUCT_CATEGORIES, PRODUCTS_CATALOG, type ProductItem } from '../data/products';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { SEO } from '../seo/SEO';
import { ROUTE_SEO_META } from '../seo/seoConfig';

function HighlightIcon({ name }: { name: HighlightItem['iconName'] }) {
  const iconProps = { className: 'h-6 w-6 text-[#14337A]', 'aria-hidden': true as const };
  switch (name) {
    case 'shield':
      return <ShieldCheck {...iconProps} />;
    case 'handshake':
      return <Handshake {...iconProps} />;
    case 'users':
      return <Users {...iconProps} />;
    case 'globe':
      return <Globe {...iconProps} />;
  }
}

export default function Home() {
  const scrollScopeRef = useScrollAnimation('home');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const featuredProducts = PRODUCTS_CATALOG.filter((p) => p.featuredOnHome).slice(0, 4);
  const divisions = PRODUCT_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => ({
    ...cat,
    count: PRODUCTS_CATALOG.filter((p) => p.categoryId === cat.id).length,
  }));

  return (
    <PageTransition>
      <SEO meta={ROUTE_SEO_META['/']} />

      <div ref={scrollScopeRef}>
        {/* SECTION 01 – HERO SLIDER / VIDEO BACKGROUND */}
        <HeroSlider />

        {/* SECTION 02 – COMPANY INTRODUCTION */}
        <MotionSection className="bg-white py-16 sm:py-22 lg:py-28">
          <div className="corporate-container">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
              <MotionBlock variant="image" className="lg:col-span-6">
                <div className="flex h-full flex-col justify-between rounded-md border border-[#E5E7EB] bg-[#F5F7FA] p-6 sm:p-8">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <div className="absolute inset-4 flex items-center justify-center">
                      <OptimizedImage
                        src={COMPANY_INFO.introShowcaseImages[0].src}
                        alt={COMPANY_INFO.introShowcaseImages[0].alt}
                        sizes="(max-width: 1024px) 100vw, 520px"
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#E5E7EB] pt-4">
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.14em] text-[#14337A] uppercase">
                        {COMPANY_INFO.introShowcaseImages[0].division}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-black">
                        {COMPANY_INFO.introShowcaseImages[0].label}
                      </p>
                    </div>
                    <Link
                      to={COMPANY_INFO.introShowcaseImages[0].to}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D93325] whitespace-nowrap shrink-0 transition-colors hover:text-[#14337A]"
                    >
                      <span>View Division</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </MotionBlock>

              <MotionBlock variant="right" className="flex flex-col justify-center lg:col-span-6">
                <SectionHeading
                  kicker={COMPANY_INFO.intro.kicker}
                  title={COMPANY_INFO.intro.headline}
                />

                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#555555]">
                  {COMPANY_INFO.intro.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8">
                  <AnimatedButton to="/about" variant="navy">
                    <span>About Our Company</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </AnimatedButton>
                </div>
              </MotionBlock>
            </div>
          </div>
        </MotionSection>

        {/* SECTION 03 – BUSINESS HIGHLIGHTS */}
        <MotionSection className="border-y border-[#E5E7EB] bg-[#F5F7FA] py-16 sm:py-20 lg:py-24">
          <div className="corporate-container">
            <MotionBlock variant="up">
              <SectionHeading
                kicker="Product Specialization"
                title="Everyday electrical, cooling, kitchen, and utility hardware."
                description="Structured across shelf-ready consumer divisions designed for hardware stores, supermarkets, and regional wholesalers."
              />
            </MotionBlock>

            <MotionStaggerGrid className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {COMPANY_INFO.highlights.map((item) => (
                <MotionStaggerItem key={item.id}>
                  <div className="group flex h-full flex-col rounded-md border border-[#E5E7EB] bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#14337A]/35 hover:shadow-[0_12px_30px_rgba(20,51,122,0.07)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#E5E7EB] bg-[#F5F7FA] transition-colors duration-200 group-hover:border-[#14337A] group-hover:bg-[#14337A]/5">
                      <HighlightIcon name={item.iconName} />
                    </div>
                    <h3 className="heading-card mt-6 text-black">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                      {item.description}
                    </p>
                  </div>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGrid>
          </div>
        </MotionSection>

        {/* SECTION 04 – PRODUCTS OVERVIEW */}
        <MotionSection className="bg-white py-16 sm:py-22 lg:py-28">
          <div className="corporate-container">
            <MotionBlock
              variant="up"
              className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
            >
              <SectionHeading
                kicker="Product Portfolio"
                title="Featured hardware, appliances & power packs."
                description="Preview highlights from our 50-item trading catalog. Click any card for model details or browse by category below."
              />
              <Link
                to="/products"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[#14337A] whitespace-nowrap shrink-0 transition-colors hover:text-[#D93325]"
              >
                <span>View All 50 Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </MotionBlock>

            <div className="mt-12">
              <ProductGrid
                products={featuredProducts}
                onViewDetails={setSelectedProduct}
                columns={4}
              />
            </div>

            {/* Five-Division Catalog Quick Directory */}
            <div className="mt-10 grid grid-cols-1 gap-3 border-t border-[#E5E7EB] pt-8 sm:grid-cols-2 lg:grid-cols-5">
              {divisions.map((div) => (
                <Link
                  key={div.id}
                  to={`/products?category=${div.id}`}
                  className="group flex flex-col justify-between rounded-md border border-[#E5E7EB] bg-[#F5F7FA]/75 p-4 transition-colors duration-150 hover:border-[#14337A] hover:bg-white"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#14337A] tabular-nums">
                      {div.count} Items
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#555555] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#D93325]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-sm font-bold text-black group-hover:text-[#14337A]">
                    {div.label}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </MotionSection>

        {/* SECTION 05 – WHY CHOOSE US */}
        <MotionSection className="border-t border-[#E5E7EB] bg-[#F5F7FA] py-16 sm:py-22 lg:py-28">
          <div className="corporate-container">
            <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Editorial & Image */}
              <MotionBlock variant="left" className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <SectionHeading
                    kicker="Why Partner With Us"
                    title="Consistent execution from shelf packaging to Doha delivery."
                    description="Working with Noor Salman Trading connects your business with shelf-ready consumer packaging, clear product referencing, and dependable order follow-through."
                  />
                </div>

                <div className="mt-8 rounded-md border border-[#E5E7EB] bg-white p-5 sm:p-6">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#F5F7FA]">
                    <div className="absolute inset-4 flex items-center justify-center">
                      <OptimizedImage
                        src={COMPANY_INFO.whyShowcaseImages[0].src}
                        alt={COMPANY_INFO.whyShowcaseImages[0].alt}
                        sizes="(max-width: 1024px) 100vw, 440px"
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#E5E7EB] pt-3">
                    <span className="text-xs font-bold text-[#14337A]">
                      {COMPANY_INFO.whyShowcaseImages[0].label}
                    </span>
                    <Link
                      to={COMPANY_INFO.whyShowcaseImages[0].to}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#D93325] whitespace-nowrap shrink-0 transition-colors hover:text-[#14337A]"
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </MotionBlock>

              {/* Right Numbered Corporate Pillars */}
              <div className="flex flex-col justify-center lg:col-span-7">
                <MotionStaggerGrid className="divide-y divide-[#E5E7EB] rounded-md border border-[#E5E7EB] bg-white">
                  {COMPANY_INFO.whyChooseUs.map((pillar) => (
                    <MotionStaggerItem key={pillar.number}>
                      <div className="flex flex-col gap-3 p-7 transition-colors duration-150 hover:bg-[#F5F7FA]/60 sm:flex-row sm:items-start sm:gap-6 sm:p-8">
                        <span
                          className="text-sm font-extrabold tracking-widest text-[#D93325] tabular-nums"
                          style={{ fontFamily: 'Manrope, sans-serif' }}
                        >
                          {pillar.number}.
                        </span>
                        <div>
                          <h3 className="heading-card text-black">{pillar.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#555555] sm:text-[15px]">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </MotionStaggerItem>
                  ))}
                </MotionStaggerGrid>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* SECTION 06 – COMPANY COMMITMENT */}
        <CTASection
          variant="navy-full"
          kicker={COMPANY_INFO.commitmentBanner.kicker}
          headline={COMPANY_INFO.commitmentBanner.headline}
          description={COMPANY_INFO.commitmentBanner.description}
          buttonLabel="Contact Us"
          buttonTo="/contact"
        />

        {/* SECTION 07 – CALL TO ACTION */}
        <CTASection
          variant="white-accent"
          kicker="Partner With Us"
          headline="Let's Build a Successful Business Relationship."
          description="Connect with our team to discuss product availability, sourcing scope, and commercial inquiries."
          buttonLabel="Get In Touch"
          buttonTo="/contact"
        />
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </PageTransition>
  );
}
