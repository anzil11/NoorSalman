import { COMPANY_INFO } from '../data/company';
import { PRODUCTS_CATALOG, type ProductItem } from '../data/products';
import {
  buildAbsoluteUrl,
  getRouteSeoMeta,
  normalizePathname,
  SEO_SITE_DEFAULTS,
  type BreadcrumbEntry,
} from './seoConfig';

export function buildOrganizationSchema(siteOrigin: string) {
  const logoUrl = buildAbsoluteUrl(siteOrigin, SEO_SITE_DEFAULTS.logoLightPath);

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteOrigin}/#organization`,
    name: COMPANY_INFO.shortName,
    url: `${siteOrigin}/`,
    description: COMPANY_INFO.supportingStatement,
    logo: {
      '@type': 'ImageObject',
      url: logoUrl,
      width: 480,
      height: 184,
    },
    email: COMPANY_INFO.contact.email.value,
    telephone: COMPANY_INFO.contact.phone.value,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'GWC Bu Sulba, B17-12, Birkath Al Awamir',
      addressLocality: 'Doha',
      addressCountry: 'QA',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: COMPANY_INFO.contact.phone.value,
        email: COMPANY_INFO.contact.email.value,
      },
    ],
  };

  if (COMPANY_INFO.contact.socialLinks.length > 0) {
    schema.sameAs = COMPANY_INFO.contact.socialLinks.map((item) => item.href);
  }

  return schema;
}

export function buildLocalBusinessSchema(siteOrigin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteOrigin}/#localbusiness`,
    name: COMPANY_INFO.shortName,
    url: `${siteOrigin}/`,
    image: buildAbsoluteUrl(siteOrigin, SEO_SITE_DEFAULTS.defaultOgImage),
    logo: buildAbsoluteUrl(siteOrigin, SEO_SITE_DEFAULTS.logoLightPath),
    description: COMPANY_INFO.supportingStatement,
    telephone: COMPANY_INFO.contact.phone.value,
    email: COMPANY_INFO.contact.email.value,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'GWC Bu Sulba, B17-12, Birkath Al Awamir',
      addressLocality: 'Doha',
      addressCountry: 'QA',
    },
    hasMap: COMPANY_INFO.contact.location.externalMapsUrl,
    parentOrganization: {
      '@id': `${siteOrigin}/#organization`,
    },
  };
}

export function buildWebSiteSchema(siteOrigin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteOrigin}/#website`,
    name: COMPANY_INFO.shortName,
    url: `${siteOrigin}/`,
    publisher: {
      '@id': `${siteOrigin}/#organization`,
    },
    inLanguage: 'en',
  };
}

export function buildBreadcrumbSchema(siteOrigin: string, breadcrumbs: BreadcrumbEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: buildAbsoluteUrl(siteOrigin, crumb.path),
    })),
  };
}

export function buildProductSchemas(siteOrigin: string, products: ProductItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Noor Salman Trading Product Categories',
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: product.name,
        description: product.shortDescription,
        category: product.categoryLabel,
        image: buildAbsoluteUrl(siteOrigin, product.image),
        url: `${siteOrigin}/products?category=${encodeURIComponent(product.categoryId)}`,
        brand: {
          '@type': 'Brand',
          name: COMPANY_INFO.shortName,
        },
      },
    })),
  };
}

export function buildRouteJsonLd(pathname: string, siteOrigin: string): Record<string, unknown>[] {
  const normalized = normalizePathname(pathname);
  const routeMeta = getRouteSeoMeta(normalized);

  if (routeMeta.key === '/404') {
    return [buildOrganizationSchema(siteOrigin), buildWebSiteSchema(siteOrigin)];
  }

  const pageUrl = buildAbsoluteUrl(siteOrigin, routeMeta.path);
  const schemas: Record<string, unknown>[] = [
    buildOrganizationSchema(siteOrigin),
    buildWebSiteSchema(siteOrigin),
    {
      '@context': 'https://schema.org',
      '@type': routeMeta.pageType,
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: routeMeta.title,
      description: routeMeta.description,
      isPartOf: {
        '@id': `${siteOrigin}/#website`,
      },
      about: {
        '@id': `${siteOrigin}/#organization`,
      },
      inLanguage: 'en',
    },
    buildBreadcrumbSchema(siteOrigin, routeMeta.breadcrumbs),
  ];

  if (normalized === '/' || normalized === '/contact') {
    schemas.push(buildLocalBusinessSchema(siteOrigin));
  }

  if (normalized === '/products') {
    schemas.push(buildProductSchemas(siteOrigin, PRODUCTS_CATALOG));
  }

  return schemas;
}
