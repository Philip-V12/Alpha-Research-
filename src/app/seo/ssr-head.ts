// Collects the <head> values a page's <Seo /> computes while it is rendered
// at build time (src/entry-server.tsx). In the browser <Seo /> writes the tags
// itself; during static rendering there is no `document`, so it records them
// here and scripts/prerender.mjs writes them into each page's HTML.

export interface SsrHead {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogType: 'website' | 'article';
  ogImage: string;
  siteName: string;
  keywords: string;
}

let current: SsrHead | null = null;

export const resetSsrHead = () => {
  current = null;
};

export const setSsrHead = (head: SsrHead) => {
  current = head;
};

export const getSsrHead = () => current;

/** Serialise JSON-LD safely for an inline <script> (blocks `</script>` breakout). */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
