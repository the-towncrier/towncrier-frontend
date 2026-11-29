import { useEffect } from 'react';

export interface SEOHeadProps {
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  url?: string;
  type?: 'website' | 'article';
}

function updateOrCreateMeta(selector: string, attrName: string, attrVal: string, content: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SEOHead({
  title,
  description = 'Real events, people and places turned into stories you step inside. Less reading. More feeling. Starting in Nigeria, heading everywhere.',
  image = 'https://thetowncrier.fyi/images/festac/queen-idia-mask.jpg',
  imageAlt = 'Towncrier - Stories that echo',
  url,
  type = 'website',
}: SEOHeadProps) {
  useEffect(() => {
    const fullTitle = title
      ? (title.toLowerCase().includes('towncrier') ? title : `${title} · Towncrier`)
      : 'Towncrier — Living Digital Archive of Real History';

    document.title = fullTitle;

    const currentUrl = url || (typeof window !== 'undefined' ? window.location.href : 'https://thetowncrier.fyi');
    const absoluteImage = image.startsWith('http')
      ? image
      : `https://thetowncrier.fyi${image.startsWith('/') ? '' : '/'}${image}`;

    // Standard metadata
    updateOrCreateMeta('meta[name="description"]', 'name', 'description', description);

    // Open Graph (WhatsApp, Facebook, LinkedIn, iMessage)
    updateOrCreateMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    updateOrCreateMeta('meta[property="og:description"]', 'property', 'og:description', description);
    updateOrCreateMeta('meta[property="og:image"]', 'property', 'og:image', absoluteImage);
    updateOrCreateMeta('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', absoluteImage);
    updateOrCreateMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', imageAlt);
    updateOrCreateMeta('meta[property="og:url"]', 'property', 'og:url', currentUrl);
    updateOrCreateMeta('meta[property="og:type"]', 'property', 'og:type', type);

    // Twitter Card
    updateOrCreateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    updateOrCreateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    updateOrCreateMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteImage);

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);
  }, [title, description, image, imageAlt, url, type]);

  return null;
}

