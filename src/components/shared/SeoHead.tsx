import { useEffect } from 'react';
import { SITE_CONFIG } from '../../config/site';

interface SeoHeadProps {
  title: string;
  description: string;
  robots?: string;
  ogType?: 'website' | 'article';
  imageAlt?: string;
}

function upsertMeta(selectorAttr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${selectorAttr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(selectorAttr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Synchronizes document title, canonical URL, Open Graph, and Twitter Card meta tags
 * across SPA routes using the active origin and pathname.
 */
export function SeoHead({
  title,
  description,
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  ogType = 'website',
  imageAlt = 'Pratinjau resmi website Muhammadiyah Youth Festival (MYF) 2027 — OPDIM VISTARA MA Muhammadiyah Unggulan Kota Gorontalo',
}: SeoHeadProps) {
  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : SITE_CONFIG.domain;
    const pathname =
      typeof window !== 'undefined' && window.location.pathname
        ? window.location.pathname
        : '/';
    const canonicalUrl = `${origin}${pathname}`;
    const ogImagePng = `${origin}/og-image.png`;

    document.title = title;
    upsertCanonical(canonicalUrl);

    upsertMeta('name', 'title', title);
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);

    // Open Graph
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:site_name', `${SITE_CONFIG.eventName} ${SITE_CONFIG.year}`);
    upsertMeta('property', 'og:locale', 'id_ID');
    upsertMeta('property', 'og:image', ogImagePng);
    upsertMeta('property', 'og:image:secure_url', ogImagePng);
    upsertMeta('property', 'og:image:type', 'image/png');
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:image:alt', imageAlt);

    // Twitter / X
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImagePng);
    upsertMeta('name', 'twitter:image:alt', imageAlt);
  }, [title, description, robots, ogType, imageAlt]);

  return null;
}
