import { ArrowRight, CheckCircle2, Package, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { modalBackdropVariants, modalPanelVariants } from '../../animations/motionVariants';
import type { ProductItem } from '../../data/products';
import { OptimizedImage } from '../Media/OptimizedImage';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-md border border-[#E5E7EB] bg-white shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Image Panel */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E5E7EB] bg-[#F5F7FA] md:col-span-5 md:aspect-auto md:min-h-[360px] md:border-r md:border-b-0">
                {!imgError ? (
                  <div className="absolute inset-6 flex items-center justify-center">
                    <OptimizedImage
                      src={product.image}
                      alt={product.imageAlt}
                      sizes="(max-width: 768px) 100vw, 360px"
                      loading="eager"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <Package className="h-10 w-10 text-[#14337A]" aria-hidden="true" />
                    <span className="mt-2 text-xs font-semibold text-[#555555]">{product.name}</span>
                  </div>
                )}
              </div>

              {/* Details Panel */}
              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold tracking-[0.12em] text-[#14337A] uppercase">
                        {product.categoryLabel}
                      </p>
                      <h2
                        id="product-modal-title"
                        className="mt-1.5 text-2xl font-extrabold text-black"
                      >
                        {product.name}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close product details"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] text-black transition-colors hover:bg-[#F5F7FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14337A]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#555555] sm:text-[15px]">
                    {product.fullDescription}
                  </p>

                  <div className="mt-6 border-t border-[#E5E7EB] pt-5">
                    <h3 className="text-xs font-bold tracking-[0.12em] text-black uppercase">
                      Trading Scope & Availability
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {product.tradeNotes.map((note) => (
                        <li key={note} className="flex items-start gap-2.5 text-sm text-[#555555]">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#14337A]"
                            aria-hidden="true"
                          />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E5E7EB] pt-5">
                  <Link
                    to={`/contact?subject=${encodeURIComponent(`Product Inquiry: ${product.name}`)}`}
                    onClick={onClose}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#D93325] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B8261A]"
                  >
                    <span>Send Product Inquiry</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex min-h-[44px] items-center rounded-md border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-[#F5F7FA]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
