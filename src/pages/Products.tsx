import { Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CTASection } from '../components/CTA/CTASection';
import { InnerHero } from '../components/Hero/Hero';
import { MotionBlock } from '../components/Motion/SectionReveal';
import { PageTransition } from '../components/PageTransition/PageTransition';
import { ProductGrid } from '../components/ProductGrid/ProductGrid';
import { ProductModal } from '../components/ProductModal/ProductModal';
import { COMPANY_INFO } from '../data/company';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS_CATALOG,
  type ProductCategoryId,
  type ProductItem,
} from '../data/products';
import { SEO } from '../seo/SEO';
import { ROUTE_SEO_META } from '../seo/seoConfig';

const VALID_CATEGORIES = new Set<ProductCategoryId>(PRODUCT_CATEGORIES.map((c) => c.id));

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const paramCategory = searchParams.get('category') as ProductCategoryId | null;
  const activeCategory: ProductCategoryId =
    paramCategory && VALID_CATEGORIES.has(paramCategory) ? paramCategory : 'all';

  const handleCategoryChange = (categoryId: ProductCategoryId) => {
    if (categoryId === 'all') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category: categoryId }, { replace: true });
    }
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: PRODUCTS_CATALOG.length };
    for (const item of PRODUCTS_CATALOG) {
      counts[item.categoryId] = (counts[item.categoryId] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS_CATALOG.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.categoryId === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const activeCategoryMeta = PRODUCT_CATEGORIES.find((c) => c.id === activeCategory);
  const seoMeta = ROUTE_SEO_META['/products'];

  return (
    <PageTransition>
      <SEO meta={seoMeta} canonicalPath="/products" />

      <div>
        {/* SECTION 01 – PRODUCTS HERO */}
        <InnerHero
          variant="light-clean"
          kicker="50-Item Trading Portfolio"
          headline="EXPERT Hardware, Lighting & Home Essentials"
          description="Browse our full catalog across LED flashlights, rechargeable fans, kitchenware, extra heavy-duty AA/AAA battery trays, and grooming & travel gear."
          image={COMPANY_INFO.productsShowcaseImage.src}
          imageAlt={COMPANY_INFO.productsShowcaseImage.alt}
          breadcrumbs={seoMeta.breadcrumbs}
        />

        {/* SECTION 02 & 03 – PRODUCT CATEGORIES & PRODUCT GRID */}
        <section className="bg-white py-14 sm:py-18 lg:py-22">
          <div className="corporate-container">
            {/* Category Navigation Bar & Search */}
            <MotionBlock
              variant="up"
              className="flex flex-col gap-5 border-b border-[#E5E7EB] pb-8"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div
                  role="tablist"
                  aria-label="Product Categories"
                  className="flex flex-wrap items-center gap-2"
                >
                  {PRODUCT_CATEGORIES.map((category) => {
                    const isActive = category.id === activeCategory;
                    const count = categoryCounts[category.id] ?? 0;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleCategoryChange(category.id)}
                        className={`relative min-h-[42px] rounded-md border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14337A] sm:text-sm ${
                          isActive
                            ? 'border-[#14337A] bg-[#14337A] text-white shadow-xs'
                            : 'border-[#E5E7EB] bg-[#F5F7FA] text-black hover:border-[#14337A]/40 hover:bg-white'
                        }`}
                      >
                        <span>
                          {category.label}{' '}
                          <span className={isActive ? 'text-white/75' : 'text-[#555555]'}>
                            ({count})
                          </span>
                        </span>
                        {isActive && (
                          <motion.span
                            layoutId="products-active-tab-line"
                            aria-hidden="true"
                            className="absolute inset-x-3.5 bottom-0 h-[2px] bg-[#D93325]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Search Input */}
                <div className="relative w-full lg:w-72 shrink-0">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#555555]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products or model no..."
                    aria-label="Search products"
                    className="min-h-[42px] w-full rounded-md border border-[#E5E7EB] bg-white pr-9 pl-10 text-sm text-black placeholder:text-[#555555]/70 focus:border-[#14337A] focus:ring-2 focus:ring-[#14337A]/20 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-sm text-[#555555] hover:bg-[#F5F7FA] hover:text-black"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </MotionBlock>

            {activeCategoryMeta && (
              <div className="mt-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-lg font-extrabold text-black sm:text-xl">
                    {activeCategoryMeta.label}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                    {activeCategoryMeta.description}
                  </p>
                </div>
                <div className="text-sm text-[#555555] whitespace-nowrap shrink-0">
                  Showing{' '}
                  <span className="font-bold text-black tabular-nums">
                    {filteredProducts.length}
                  </span>{' '}
                  {filteredProducts.length === 1 ? 'product' : 'products'}
                </div>
              </div>
            )}

            {/* Product Grid */}
            <div className="mt-8">
              <ProductGrid
                products={filteredProducts}
                onViewDetails={setSelectedProduct}
                showInquiryAction
                columns={3}
              />
            </div>
          </div>
        </section>

        {/* SECTION 05 – PRODUCT INQUIRY CTA */}
        <CTASection
          variant="white-accent"
          kicker="Trade Sourcing"
          headline="Looking for the Right Products?"
          description="Contact our team to discuss your product requirements and business inquiries."
          buttonLabel="Send an Inquiry"
          buttonTo="/contact"
        />
      </div>

      {/* SECTION 04 – PRODUCT DETAILS MODAL */}
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </PageTransition>
  );
}
