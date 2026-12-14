import { ArrowUpRight, Package } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { ProductItem } from '../../data/products';
import { OptimizedImage } from '../Media/OptimizedImage';

interface ProductCardProps {
  product: ProductItem;
  onViewDetails: (product: ProductItem) => void;
  showInquiryAction?: boolean;
  priority?: boolean;
}

export function ProductCard({
  product,
  onViewDetails,
  showInquiryAction = false,
  priority = false,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-[#E5E7EB] bg-white transition-all duration-200 hover:border-[#14337A]/35 hover:shadow-[0_14px_34px_rgba(20,51,122,0.08)]">
      {/* Consistent 4:3 Studio Frame with Explicit Inset Box & Multiply Blend */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E5E7EB] bg-[#F5F7FA]">
        {!imgError ? (
          <div className="absolute inset-4 flex items-center justify-center">
            <OptimizedImage
              src={product.image}
              alt={product.imageAlt}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : 'auto'}
              onError={() => setImgError(true)}
              className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </div>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#F5F7FA] p-6 text-center">
            <Package className="h-8 w-8 text-[#14337A]" aria-hidden="true" />
            <span className="mt-2 text-xs font-semibold text-[#555555]">{product.name}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold tracking-[0.08em] text-[#14337A] uppercase">
          {product.categoryLabel}
        </p>

        <h3 className="heading-card mt-2 text-black">{product.name}</h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#555555]">
          {product.shortDescription}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5E7EB] pt-5">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#14337A] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0E2458] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14337A]"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {showInquiryAction && (
            <Link
              to={`/contact?subject=${encodeURIComponent(`Product Inquiry: ${product.name}`)}`}
              className="inline-flex min-h-[40px] items-center rounded-md border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-semibold text-black whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D93325] hover:text-[#D93325] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14337A]"
            >
              Inquire Now
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
