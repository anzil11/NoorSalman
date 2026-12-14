import { useEffect, useState } from 'react';

export interface ImageDimensionMeta {
  width: number;
  height: number;
  hasResponsive600w?: boolean;
  hasAvif?: boolean;
  hasWebp?: boolean;
}

const IMAGE_METADATA: Record<string, ImageDimensionMeta> = {
  '/images/noor-salman-trading-og-showcase.jpg': {
    width: 1200,
    height: 630,
    hasResponsive600w: false,
    hasAvif: false,
    hasWebp: true,
  },
};

export interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'async' | 'sync' | 'auto';
  width?: number;
  height?: number;
  onError?: () => void;
}

export function OptimizedImage({
  src,
  alt,
  className = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
  loading = 'lazy',
  fetchPriority = 'auto',
  decoding = 'async',
  width,
  height,
  onError,
}: OptimizedImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return null;
  }

  const isProductStudioImg =
    src.startsWith('/images/products/') && (src.endsWith('.png') || src.endsWith('.jpg'));
  const isCustomBannerImg = src.startsWith('/images/') && (src.endsWith('.png') || src.endsWith('.jpg'));
  const basePath = isCustomBannerImg ? src.slice(0, -4) : null;
  const meta = IMAGE_METADATA[src];

  const resolvedWidth = width ?? meta?.width ?? (isProductStudioImg ? 1000 : undefined);
  const resolvedHeight = height ?? meta?.height ?? (isProductStudioImg ? 750 : undefined);

  const handleImgError = () => {
    setHasError(true);
    onError?.();
  };

  if (basePath && isProductStudioImg) {
    return (
      <picture className="flex h-full w-full items-center justify-center">
        <source
          type="image/webp"
          srcSet={`${basePath}-600w.webp 600w, ${basePath}.webp 1000w`}
          sizes={sizes}
        />
        <img
          src={src}
          alt={alt}
          width={resolvedWidth}
          height={resolvedHeight}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className={className}
        />
      </picture>
    );
  }

  if (basePath && meta?.hasWebp) {
    return (
      <picture className="flex h-full w-full items-center justify-center">
        {meta.hasAvif && <source type="image/avif" srcSet={`${basePath}.avif`} />}
        <source type="image/webp" srcSet={`${basePath}.webp`} sizes={sizes} />
        <img
          src={src}
          alt={alt}
          width={resolvedWidth}
          height={resolvedHeight}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className={className}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={resolvedWidth}
      height={resolvedHeight}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={handleImgError}
      className={className}
    />
  );
}
