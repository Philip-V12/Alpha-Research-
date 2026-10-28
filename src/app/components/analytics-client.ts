// Central analytics layer for Alpha Research.
//
// Two providers are supported and both are OPTIONAL — the site works fine with
// neither. Nothing loads (and no cookies are set) until you supply an ID, so
// there is zero performance/privacy cost until you opt in.
//
//   1. Google Analytics 4  — audience + conversion reporting
//   2. Microsoft Clarity   — free heatmaps + session replay
//
// ── HOW TO TURN THEM ON ────────────────────────────────────────────────────
// Preferred: set build-time env vars (e.g. in Netlify → Site settings → Env):
//     VITE_GA4_ID       = G-XXXXXXXXXX
//     VITE_CLARITY_ID   = xxxxxxxxxx
// Fallback: hard-code them in the two constants just below.
// ---------------------------------------------------------------------------

const env = (import.meta as unknown as { env?: Record<string, string> }).env ?? {};

/** Google Analytics 4 Measurement ID, e.g. "G-XXXXXXXXXX". Empty = disabled. */
export const GA4_ID: string = env.VITE_GA4_ID || 'G-7NHWL1Y5D5';

/** Google Ads conversion tag ID. Env var overrides the hard-coded default. */
export const GADS_ID: string = env.VITE_GADS_ID || 'AW-18395198753';

/** Microsoft Clarity project ID, e.g. "abcd1234ef". Empty = disabled. */
export const CLARITY_ID: string = env.VITE_CLARITY_ID || 'yvo57i7wmx';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
    /** Set by scripts/prerender.mjs so build-time snapshots never load or record analytics. */
    __PRERENDER__?: boolean;
  }
}

let initialised = false;

function injectScript(src: string, async = true) {
  const s = document.createElement('script');
  s.src = src;
  s.async = async;
  document.head.appendChild(s);
  return s;
}

/** Load the analytics vendors once. Safe to call repeatedly; no-op after first. */
export function initAnalytics() {
  if (initialised || typeof window === 'undefined' || window.__PRERENDER__) return;
  initialised = true;

  // ── Google tag (shared by GA4 + Google Ads; loaded once) ──
  if (GA4_ID || GADS_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag('js', new Date());
    // We send GA4 page_view manually on each SPA route change instead.
    if (GA4_ID) window.gtag('config', GA4_ID, { send_page_view: false });
    if (GADS_ID) window.gtag('config', GADS_ID);
    injectScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID || GADS_ID}`);
  }

  // ── Microsoft Clarity ──
  if (CLARITY_ID) {
    /* eslint-disable */
    (function (c: any, l: Document, a: string, r: string) {
      c[a] =
        c[a] ||
        function () {
          (c[a].q = c[a].q || []).push(arguments);
        };
      const t = l.createElement(r) as HTMLScriptElement;
      t.async = true;
      t.src = 'https://www.clarity.ms/tag/' + CLARITY_ID;
      const y = l.getElementsByTagName(r)[0];
      y.parentNode!.insertBefore(t, y);
    })(window as any, document, 'clarity', 'script');
    /* eslint-enable */
  }
}

/** Record an SPA page view (GA4). Call on every route change. */
export function trackPageView(path: string, title?: string) {
  if ((GA4_ID || GADS_ID) && window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_location: window.location.href,
      page_title: title ?? document.title,
    });
  }
}

/**
 * Record a conversion / interaction event across both providers.
 * @example trackEvent('generate_lead', { form: 'enquiry', service: 'Thesis' })
 */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if ((GA4_ID || GADS_ID) && window.gtag) {
    window.gtag('event', name, params);
  }
  if (CLARITY_ID && window.clarity) {
    // Clarity custom tags help you filter session replays by action.
    try {
      window.clarity('event', name);
    } catch {
      /* ignore */
    }
  }
}
