import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { initAnalytics, trackPageView } from './analytics-client';

/**
 * Guarantees the responsive viewport meta tag exists so the site scales to the
 * device width on phones (Vite's generated shell usually includes it, but we
 * enforce it here since there is no editable index.html in source). `viewport-fit=cover`
 * lets full-bleed sections extend under notches / rounded corners.
 */
function ensureViewportMeta() {
  const content =
    'width=device-width, initial-scale=1, minimum-scale=1, viewport-fit=cover';
  let meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'viewport';
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

/**
 * Site-wide analytics + head hygiene. Mounted once inside Layout.
 * - Loads GA4 / Clarity (only if IDs are configured).
 * - Ensures the mobile viewport meta tag.
 * - Sends a page_view on every SPA route change.
 */
export function Analytics() {
  const location = useLocation();

  useEffect(() => {
    ensureViewportMeta();
    initAnalytics();
  }, []);

  useEffect(() => {
    // Defer so the new document.title (set by <Seo />) is in place first.
    const id = window.setTimeout(() => {
      trackPageView(location.pathname + location.search);
    }, 0);
    return () => window.clearTimeout(id);
  }, [location.pathname, location.search]);

  return null;
}
