import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

interface MetaOptions {
  title: string;
  description: string;
  path?: string;
  type?: 'website' | 'article';
  image?: string;
  jsonLd?: Record<string, unknown>;
}

function setMetaTag(selector: string, attribute: string, value: string): void {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    if (selector.includes('property=')) {
      const match = selector.match(/property="([^"]+)"/);
      if (match) element.setAttribute('property', match[1]);
    } else if (selector.includes('name=')) {
      const match = selector.match(/name="([^"]+)"/);
      if (match) element.setAttribute('name', match[1]);
    }
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

export function useDocumentMeta({
  title,
  description,
  path,
  type = 'website',
  image = '/og-preview.jpg',
  jsonLd,
}: MetaOptions): void {
  useEffect(() => {
    const fullTitle = title.includes(siteConfig.name) ? title : `${title} — ${siteConfig.name}`;
    document.title = fullTitle;

    setMetaTag('meta[name="description"]', 'content', description);
    setMetaTag('meta[property="og:type"]', 'content', type);
    setMetaTag('meta[property="og:title"]', 'content', fullTitle);
    setMetaTag('meta[property="og:description"]', 'content', description);
    setMetaTag('meta[name="twitter:title"]', 'content', fullTitle);
    setMetaTag('meta[name="twitter:description"]', 'content', description);

    if (typeof window !== 'undefined') {
      const resolvedImage = image.startsWith('http')
        ? image
        : `${window.location.origin}${image}`;
      setMetaTag('meta[property="og:image"]', 'content', resolvedImage);
      setMetaTag('meta[name="twitter:image"]', 'content', resolvedImage);
    }

    const canonicalUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${path ?? window.location.pathname}`
        : '';

    if (canonicalUrl) {
      let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
      setMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
    }

    const scriptId = 'route-structured-data';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    if (jsonLd) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, path, jsonLd]);
}
