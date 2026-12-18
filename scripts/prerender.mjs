// Post-build static rendering. Runs after the client build (dist/) and the
// SSR build of src/entry-server.tsx (dist-ssr/). For every public URL it
// renders the React page to HTML, writes that page's <title>, description,
// canonical, robots, Open Graph and Twitter tags into <head>, and saves it as
// dist/<route>.html. It also writes dist/404.html and dist/sitemap.xml.
//
// It fails the build if any page fails to render. Publishing an empty JS
// shell is what kept the live site invisible to Bing and AI crawlers, so a
// broken render should stop the deploy rather than ship silently.
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DIST = join(ROOT, 'dist');
const SSR_ENTRY = join(ROOT, 'dist-ssr', 'entry-server.js');

const ssr = await import(pathToFileURL(SSR_ENTRY).href);
const { render, getAllPaths, NOT_FOUND_PATH, SITE_URL, SITE_CONTENT_UPDATED, articles, articleDates, locationRedirects } = ssr;

const template = readFileSync(join(DIST, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('dist/index.html has no empty #root');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function headTags(h) {
  const tags = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    `<meta name="robots" content="${esc(h.robots)}" />`,
    `<meta property="og:type" content="${esc(h.ogType)}" />`,
    `<meta property="og:site_name" content="${esc(h.siteName)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${esc(h.canonical)}" />`,
    `<meta property="og:image" content="${esc(h.ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${esc(h.ogImage)}" />`,
  ];
  if (!/noindex/.test(h.robots)) tags.splice(3, 0, `<link rel="canonical" href="${esc(h.canonical)}" />`);
  if (h.keywords) tags.push(`<meta name="keywords" content="${esc(h.keywords)}" />`);
  return tags.join('\n    ');
}

function page(html, head) {
  return template
    // Drop the shell's generic title/description; the page's own replace them.
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('</head>', `    ${headTags(head)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

const outFile = (route) => (route === '/' ? join(DIST, 'index.html') : join(DIST, `${route.slice(1)}.html`));

const failures = [];
const indexable = [];
const pages = new Map();

for (const route of getAllPaths()) {
  try {
    const { html, head } = await render(route);
    if (!head) throw new Error('page rendered without <Seo />');
    if (!html || html.length < 500) throw new Error('page rendered almost no HTML');
    pages.set(route, page(html, head));
    if (!/noindex/.test(head.robots)) indexable.push(route);
  } catch (err) {
    failures.push(`${route}: ${err?.message ?? err}`);
  }
}

// 404 page (Netlify serves it with a real 404 status, see netlify.toml).
try {
  const { html, head } = await render(NOT_FOUND_PATH);
  writeFileSync(join(DIST, '404.html'), page(html, head), 'utf8');
} catch (err) {
  failures.push(`404 page: ${err?.message ?? err}`);
}

if (failures.length) {
  console.error(`prerender: ${failures.length} page(s) failed to render:\n  ${failures.join('\n  ')}`);
  process.exit(1);
}

// Write pages only after every render succeeded (index.html is the template).
// `/about` is saved as about.html so Netlify serves it at the slash-less URL
// used in canonicals and the sitemap.
for (const [route, html] of pages) {
  const file = outFile(route);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html, 'utf8');
}

// sitemap.xml with real lastmod dates: each article's own updated date, the
// site content date for everything else.
const articleUpdated = new Map(articles.map((a) => [`/blog/${a.slug}`, articleDates(a).updated]));
const priority = (r) =>
  r === '/' ? '1.0'
  : ['/services', '/pricing', '/blog'].includes(r) ? '0.9'
  : r.startsWith('/blog/locations/') ? '0.5'
  : '0.8';
const urls = indexable
  .map((r) => {
    const loc = `${SITE_URL}${r === '/' ? '/' : r}`;
    const lastmod = articleUpdated.get(r) ?? SITE_CONTENT_UPDATED;
    return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><priority>${priority(r)}</priority></url>`;
  })
  .join('\n');
writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  'utf8',
);

// Location pages merged into their parent city (neighbourhoods, landmarks and
// second spellings) redirect permanently, so old links and Google's index
// carry over to the city page. Netlify reads _redirects before netlify.toml.
const redirectLines = locationRedirects.map(
  (r) => `/blog/locations/${r.from}  /blog/locations/${r.to}  301!`,
);
// public/_redirects is a stray folder in the repo (it holds an empty
// main.tsx), and Vite copies it into dist/. Replace the copy with the file.
rmSync(join(DIST, '_redirects'), { recursive: true, force: true });
writeFileSync(join(DIST, '_redirects'), `${redirectLines.join('\n')}\n`, 'utf8');

rmSync(join(ROOT, 'dist-ssr'), { recursive: true, force: true });
console.log(`prerender: ${pages.size} pages + 404.html, sitemap.xml with ${indexable.length} URLs, ${redirectLines.length} location redirects`);
