import { motion } from 'motion/react';
import { CORPORATE_EASE } from '../../animations/motionVariants';
import type { ProductItem } from '../../data/products';
import { ProductCard } from '../ProductCard/ProductCard';

interface ProductGridProps {
  products: ProductItem[];
  onViewDetails: (product: ProductItem) => void;
  showInquiryAction?: boolean;
  columns?: 2 | 3 | 4;
}

export function ProductGrid({
  products,
  onViewDetails,
  showInquiryAction = false,
  columns = 3,
}: ProductGridProps) {
  const gridColsClass =
    columns === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : columns === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  if (products.length === 0) {
    return (
      <div className="rounded-md border border-[#E5E7EB] bg-[#F5F7FA] p-10 text-center">
        <p className="text-base font-semibold text-black">No products found in this category.</p>
        <p className="mt-2 text-sm text-[#555555]">
          Select another product category or contact our trading desk for specific sourcing requirements.
        </p>
      </div>
    );
  }

  return (
    <div className={`grid gap-6 lg:gap-7 ${gridColsClass}`}>
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.35,
            delay: Math.min(index * 0.03, 0.18),
            ease: CORPORATE_EASE,
          }}
        >
          <ProductCard
            product={product}
            onViewDetails={onViewDetails}
            showInquiryAction={showInquiryAction}
            priority={index < 6}
          />
        </motion.div>
      ))}
    </div>
  );
}
