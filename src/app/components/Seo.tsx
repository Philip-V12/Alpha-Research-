import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION, OG_IMAGE } from '../seo/seo-config';
import { setSsrHead } from '../seo/ssr-head';

interface SeoProps {
  title: string;
  description?: string;
  /** Comma-free list of keywords for the meta keywords tag */
  keywords?: string[];
  /** Override the canonical path (defaults to the current route) */
  path?: string;
  /** og:type — "website" for landing pages, "article" for content pages */
  type?: 'website' | 'article';
  /** Prevent indexing (e.g. 404 page) */
  noindex?: boolean;
}

/**
 * Replace every existing match of `selector` in <head> with a single element.
 * React 18 renders <title>/<meta>/<link> where they appear in the tree (inside
 * <body>), where search engines ignore canonical/robots and fall back to the
 * shell's generic title, so we write these tags straight into <head>.
 */
function upsertHeadTag(selector: string, tag: 'meta' | 'link', attrs: Record<string, string>) {
  document.head.querySelectorAll(selector).forEach((el) => el.remove());
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  document.head.appendChild(el);
}

/** Google truncates titles ~60 chars and descriptions ~155 chars. */
const MAX_TITLE = 60;
const MAX_DESC = 155;

/** Drop the trailing brand / extra " | " segments until the title fits. */
function fitTitle(raw: string): string {
  let t = raw.trim();
  while (t.length > MAX_TITLE && t.includes(' | ')) t = t.slice(0, t.lastIndexOf(' | '));
  return t;
}

/** Trim to the last whole word that fits, ending with an ellipsis. */
function fitDescription(raw: string): string {
  const d = raw.trim().replace(/\s+/g, ' ');
  if (d.length <= MAX_DESC) return d;
  const cut = d.slice(0, MAX_DESC - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:—–-]+$/, '') + '…';
}

export function Seo({ title: rawTitle, description, keywords, path, type = 'website', noindex }: SeoProps) {
  const location = useLocation();
  // Always canonicalise without a trailing slash so /about and /about/ resolve
  // to one URL (matching sitemap.xml).
  const rawPath = path ?? location.pathname;
  const canonicalPath = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') || '/' : rawPath;
  const canonical = `${SITE_URL}${canonicalPath === '/' ? '/' : canonicalPath}`;
  const title = fitTitle(rawTitle);
  const desc = fitDescription(description ?? DEFAULT_DESCRIPTION);
  const keywordContent = keywords && keywords.length > 0 ? keywords.join(', ') : '';
  const robots = noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large';

  // Build-time static rendering: no document, so hand the tags to the renderer.
  if (typeof document === 'undefined') {
    setSsrHead({
      title, description: desc, canonical, robots, ogType: type,
      ogImage: OG_IMAGE, siteName: SITE_NAME, keywords: keywordContent,
    });
  }

  useEffect(() => {
    // Collapse any shell/previous <title>s into one.
    const titles = document.head.querySelectorAll('title');
    titles.forEach((el, i) => i > 0 && el.remove());
    document.title = title;

    const meta = (key: 'name' | 'property', value: string, content: string) =>
      upsertHeadTag(`meta[${key}="${value}"]`, 'meta', { [key]: value, content });

    meta('name', 'description', desc);
    if (keywordContent) meta('name', 'keywords', keywordContent);
    else document.head.querySelectorAll('meta[name="keywords"]').forEach((el) => el.remove());
    // Also overrides any `noindex, nofollow` tag a hosting template injected.
    meta('name', 'robots', robots);
    upsertHeadTag('link[rel="canonical"]', 'link', { rel: 'canonical', href: canonical });

    meta('property', 'og:type', type);
    meta('property', 'og:site_name', SITE_NAME);
    meta('property', 'og:title', title);
    meta('property', 'og:description', desc);
    meta('property', 'og:url', canonical);
    meta('property', 'og:image', OG_IMAGE);

    meta('name', 'twitter:card', 'summary_large_image');
    meta('name', 'twitter:title', title);
    meta('name', 'twitter:description', desc);
    meta('name', 'twitter:image', OG_IMAGE);
  }, [title, desc, keywordContent, robots, canonical, type]);

  return null;
}
