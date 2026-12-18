// Build-time static renderer. `npm run build:seo` bundles this file with
// `vite build --ssr`, then scripts/prerender.mjs calls render() for every
// public URL and writes fully-rendered HTML into dist/. Crawlers that do not
// run JavaScript (Bing, which also feeds ChatGPT and Copilot, GPTBot,
// ClaudeBot, PerplexityBot, social link previews) get the real page content.
// No headless browser is involved, so it cannot fail for lack of Chromium.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { routes } from './app/routes';
import { resetSsrHead, getSsrHead } from './app/seo/ssr-head';
import { SITE_URL, SITE_CONTENT_UPDATED } from './app/seo/seo-config';
import { articles } from './app/blog/articles';
import { serviceSlugs } from './app/services/serviceItems';
import { cities, locationRedirects } from './app/locations/cities';

export { SITE_URL, SITE_CONTENT_UPDATED };
export { articleDates } from './app/blog/articles';
export { articles };
export { locationRedirects };

/** A path no route matches; renders the NotFound page for dist/404.html. */
export const NOT_FOUND_PATH = '/__not-found__';

const STATIC_PATHS = [
  '/', '/about', '/services', '/what-we-do', '/contact', '/enquire', '/pricing',
  '/blog', '/blog/locations',
  '/services/thesis-statistics', '/services/thesis-editing', '/services/phd-synopsis',
  '/services/thesis-chapters', '/services/research-paper', '/services/journal-publication',
  '/tools/ansys', '/tools/cfd', '/tools/simulink', '/tools/matlab', '/tools/spss',
  '/formats/latex', '/formats/ieee-format', '/formats/apa-mla', '/formats/harvard',
  '/journals/scopus', '/journals/sci', '/journals/ieee', '/journals/pubmed', '/journals/abdc',
];

/** Every public URL, derived from the same data the pages render from. */
export function getAllPaths(): string[] {
  const paths = [
    ...STATIC_PATHS,
    ...serviceSlugs.map((s) => `/services/${s}`),
    ...articles.map((a) => `/blog/${a.slug}`),
    ...cities.map((c) => `/blog/locations/${c.slug}`),
  ];
  return [...new Set(paths)];
}

export async function render(path: string) {
  resetSsrHead();
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(`${SITE_URL}${path}`));
  if (context instanceof Response) {
    throw new Error(`route returned a ${context.status} response`);
  }
  const router = createStaticRouter(handler.dataRoutes, context);
  const html = renderToString(
    <React.StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </React.StrictMode>,
  );
  return { html, head: getSsrHead() };
}
