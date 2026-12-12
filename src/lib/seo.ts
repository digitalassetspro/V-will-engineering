export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  jsonLd?: Record<string, unknown>;
}

/**
 * Updates document title, meta description, OpenGraph tags, canonical link,
 * and route-specific JSON-LD structured data cleanly on navigation.
 */
export function applyPageSeo(meta: PageSeoMeta) {
  if (typeof document === 'undefined') return;

  document.title = meta.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', meta.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

  const origin = window.location.origin || 'https://www.vwillengineering.com';
  const normalizedPath = meta.canonicalPath.startsWith('/')
    ? meta.canonicalPath
    : `/${meta.canonicalPath}`;
  const canonicalHref = `${origin}${normalizedPath}`;

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalHref);

  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalHref);

  // Route-level JSON-LD (e.g., Service, BreadcrumbList)
  const existingRouteSchema = document.getElementById('vwill-route-jsonld');
  if (meta.jsonLd) {
    const script =
      existingRouteSchema instanceof HTMLScriptElement
        ? existingRouteSchema
        : document.createElement('script');
    script.id = 'vwill-route-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(meta.jsonLd);
    if (!existingRouteSchema) {
      document.head.appendChild(script);
    }
  } else if (existingRouteSchema) {
    existingRouteSchema.remove();
  }
}
