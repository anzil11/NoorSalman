export type SeoRouteKey = '/' | '/about' | '/products' | '/contact' | '/404';

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export interface RouteSeoMeta {
  key: SeoRouteKey;
  path: string;
  title: string;
  description: string;
  robots: string;
  googlebot: string;
  ogImage: string;
  ogImageAlt: string;
  pageType: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ContactPage';
  breadcrumbs: BreadcrumbEntry[];
}

function readEnv(key: string): string {
  const viteEnv =
    typeof import.meta !== 'undefined' && (import.meta as unknown as { env?: Record<string, unknown> }).env
      ? (import.meta as unknown as { env: Record<string, unknown> }).env[key]
      : undefined;

  if (typeof viteEnv === 'string' && viteEnv.trim()) {
    return viteEnv.trim();
  }

  if (typeof process !== 'undefined' && process.env && typeof process.env[key] === 'string') {
    const val = process.env[key]?.trim();
    if (val) return val;
  }

  return '';
}

export const SEO_ENV = {
  get siteUrl(): string {
    return readEnv('VITE_SITE_URL') || readEnv('APP_URL');
  },
  get gaMeasurementId(): string {
    return readEnv('VITE_GA_MEASUREMENT_ID');
  },
  get googleSiteVerification(): string {
    return readEnv('VITE_GOOGLE_SITE_VERIFICATION');
  },
  get bingSiteVerification(): string {
    return readEnv('VITE_BING_SITE_VERIFICATION');
  },
};

export const SEO_SITE_DEFAULTS = {
  siteName: 'Noor Salman Trading',
  author: 'Noor Salman Trading',
  themeColor: '#14337A',
  locale: 'en_US',
  logoLightPath: '/assets/logo/noor-logo-light-bg.png',
  defaultOgImage: '/images/noor-salman-trading-og-showcase.jpg',
  defaultOgImageAlt:
    'Noor Salman Trading product range featuring searchlights, rechargeable mini fans, kitchenware, and heavy-duty batteries',
};

export const ROUTE_SEO_META: Record<SeoRouteKey, RouteSeoMeta> = {
  '/': {
    key: '/',
    path: '/',
    title: 'Noor Salman Trading | Trusted Trading Company',
    description:
      'Discover Noor Salman Trading, a professional trading company committed to quality products, trusted business relationships, and reliable trading solutions.',
    robots: 'index, follow, max-image-preview:large',
    googlebot: 'index, follow',
    ogImage: '/images/noor-salman-trading-og-showcase.jpg',
    ogImageAlt:
      'Noor Salman Trading product showcase featuring EXPERT searchlights, rechargeable fans, electric kettle, and battery packs',
    pageType: 'WebPage',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  '/about': {
    key: '/about',
    path: '/about',
    title: 'About Noor Salman Trading | Our Company & Values',
    description:
      'Learn about Noor Salman Trading, our company values, business approach, commitment to quality, and professional trading solutions.',
    robots: 'index, follow, max-image-preview:large',
    googlebot: 'index, follow',
    ogImage: '/images/products/expert-japan-rechargeable-mini-fan-8inch-ex0264rtf.png',
    ogImageAlt: 'Noor Salman Trading featured portable fan and commercial distribution line',
    pageType: 'AboutPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
  },
  '/products': {
    key: '/products',
    path: '/products',
    title: 'Products | Noor Salman Trading',
    description:
      "Explore Noor Salman Trading's product offerings and discover quality-focused trading solutions for your business requirements.",
    robots: 'index, follow, max-image-preview:large',
    googlebot: 'index, follow',
    ogImage: '/images/noor-salman-trading-og-showcase.jpg',
    ogImageAlt: 'Noor Salman Trading catalog across lighting, cooling fans, batteries, and kitchenware',
    pageType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
    ],
  },
  '/contact': {
    key: '/contact',
    path: '/contact',
    title: 'Contact Noor Salman Trading | Business Inquiries',
    description:
      'Contact Noor Salman Trading for product inquiries, business opportunities, and professional trading information.',
    robots: 'index, follow, max-image-preview:large',
    googlebot: 'index, follow',
    ogImage: '/images/noor-salman-trading-og-showcase.jpg',
    ogImageAlt: 'Contact Noor Salman Trading in Doha, Qatar for wholesale and product inquiries',
    pageType: 'ContactPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ],
  },
  '/404': {
    key: '/404',
    path: '/404',
    title: 'Page Not Found | Noor Salman Trading',
    description: 'The requested page could not be found on Noor Salman Trading.',
    robots: 'noindex, nofollow',
    googlebot: 'noindex, nofollow',
    ogImage: '/images/noor-salman-trading-og-showcase.jpg',
    ogImageAlt: 'Noor Salman Trading website',
    pageType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Page Not Found', path: '/404' },
    ],
  },
};

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function getRouteSeoMeta(pathname: string): RouteSeoMeta {
  const normalized = normalizePathname(pathname);
  if (normalized === '/' || normalized === '/about' || normalized === '/products' || normalized === '/contact') {
    return ROUTE_SEO_META[normalized];
  }
  return ROUTE_SEO_META['/404'];
}

export function resolveSiteOrigin(runtimeOrigin?: string): string {
  const configured = SEO_ENV.siteUrl.replace(/\/+$/, '');
  if (configured && /^https?:\/\//i.test(configured) && !configured.includes('YOUR_DOMAIN') && !configured.includes('MY_APP_URL')) {
    return configured;
  }

  if (runtimeOrigin && /^https?:\/\//i.test(runtimeOrigin)) {
    return runtimeOrigin.replace(/\/+$/, '');
  }

  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }

  return 'https://noorsalmantrading.com';
}

export function buildAbsoluteUrl(siteOrigin: string, path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const cleanOrigin = siteOrigin.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanOrigin}${cleanPath}`;
}
