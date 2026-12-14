import { useEffect } from 'react';
import {
  buildAbsoluteUrl,
  SEO_ENV,
  SEO_SITE_DEFAULTS,
  resolveSiteOrigin,
  type BreadcrumbEntry,
  type RouteSeoMeta,
} from './seoConfig';
import { buildRouteJsonLd } from './structuredData';

interface SEOProps {
  meta: RouteSeoMeta;
  canonicalPath?: string;
  breadcrumbsOverride?: BreadcrumbEntry[];
  jsonLdExtra?: Record<string, unknown>[];
}

function upsertMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string,
): void {
  if (!content) return;
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMetaTag(attribute: 'name' | 'property', key: string): void {
  const el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  el?.remove();
}

function upsertCanonicalLink(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SEO({ meta, canonicalPath, jsonLdExtra }: SEOProps) {
  useEffect(() => {
    const siteOrigin = resolveSiteOrigin();
    const targetPath = canonicalPath ?? meta.path;
    const canonicalUrl = buildAbsoluteUrl(siteOrigin, targetPath);
    const ogImageUrl = buildAbsoluteUrl(siteOrigin, meta.ogImage);

    document.title = meta.title;

    upsertMetaTag('name', 'description', meta.description);
    upsertMetaTag('name', 'robots', meta.robots);
    upsertMetaTag('name', 'googlebot', meta.googlebot);
    upsertMetaTag('name', 'author', SEO_SITE_DEFAULTS.author);
    upsertMetaTag('name', 'theme-color', SEO_SITE_DEFAULTS.themeColor);

    if (SEO_ENV.googleSiteVerification) {
      upsertMetaTag('name', 'google-site-verification', SEO_ENV.googleSiteVerification);
    } else {
      removeMetaTag('name', 'google-site-verification');
    }

    if (SEO_ENV.bingSiteVerification) {
      upsertMetaTag('name', 'msvalidate.01', SEO_ENV.bingSiteVerification);
    } else {
      removeMetaTag('name', 'msvalidate.01');
    }

    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:site_name', SEO_SITE_DEFAULTS.siteName);
    upsertMetaTag('property', 'og:locale', SEO_SITE_DEFAULTS.locale);
    upsertMetaTag('property', 'og:title', meta.title);
    upsertMetaTag('property', 'og:description', meta.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', ogImageUrl);
    upsertMetaTag('property', 'og:image:alt', meta.ogImageAlt);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', meta.title);
    upsertMetaTag('name', 'twitter:description', meta.description);
    upsertMetaTag('name', 'twitter:image', ogImageUrl);
    upsertMetaTag('name', 'twitter:image:alt', meta.ogImageAlt);

    upsertCanonicalLink(canonicalUrl);

    document.head
      .querySelectorAll('script[type="application/ld+json"][data-seo-ld="true"]')
      .forEach((node) => node.remove());

    const schemas = [
      ...buildRouteJsonLd(meta.path, siteOrigin),
      ...(jsonLdExtra ?? []),
    ];

    schemas.forEach((schemaObj) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-ld', 'true');
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });
  }, [meta, canonicalPath, jsonLdExtra]);

  return null;
}
