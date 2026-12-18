import { Outlet, Link, useLocation } from 'react-router';
import { Menu, X, ArrowRight, MessageCircle, FileText } from 'lucide-react';
import { useState } from 'react';
import { LogoMark, Wordmark } from './LogoMark';
import { jsonLd } from '../seo/ssr-head';
import { WhatsAppButton } from './WhatsAppButton';
import { ScrollToTop } from './ScrollToTop';
import { BackToTop } from './BackToTop';
import { BackBar } from './BackBar';
import { ExitIntentPopup } from './ExitIntentPopup';
import { Analytics } from './Analytics';
import { trackEvent } from './analytics-client';
import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION } from '../seo/seo-config';

// Public social / directory profiles. Fill these in as they go live — search
// engines and AI assistants use `sameAs` to confirm brand identity and to build
// a Knowledge Panel. Any left as empty strings are filtered out below.
const SOCIAL_LINKS: string[] = [
  // 'https://www.linkedin.com/company/alpha-academic-research',
  // 'https://www.facebook.com/alpharesearch.study',
  // 'https://www.instagram.com/alpharesearch.study',
  // 'https://twitter.com/alpharesearch',
  // 'https://www.youtube.com/@alpharesearch',
].filter(Boolean);

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: 'Alpha Academic Research Consultants',
  alternateName: [SITE_NAME, 'Alpha Research India', 'Alpha Academic Research'],
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-image.png`,
  description: DEFAULT_DESCRIPTION,
  email: 'info@alpharesearch.study',
  telephone: ['+91-730-654-1212'],
  ...(SOCIAL_LINKS.length ? { sameAs: SOCIAL_LINKS } : {}),
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'IN',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'info@alpharesearch.study',
      telephone: '+91-730-654-1212',
      availableLanguage: ['English', 'Hindi'],
      areaServed: ['IN', 'AE', 'GB', 'US', 'AU', 'QA', 'SA', 'DE', 'AT', 'CA'],
    },
  ],
  areaServed: [
    'India', 'UAE', 'United Kingdom', 'United States', 'Australia',
    'Qatar', 'Saudi Arabia', 'Germany', 'Austria', 'Canada',
  ],
  priceRange: '₹₹',
  parentOrganization: {
    '@type': 'Organization',
    name: 'Olasco Ventures India Pvt. Ltd.',
  },
  foundingDescription: 'Joint venture by IIM and IIT alumni',
  knowsAbout: [
    'Thesis writing service India',
    'PhD thesis help',
    'Dissertation writing service',
    'PhD synopsis writing',
    'Research paper writing',
    'Journal publication support',
    'Statistical analysis for research',
    'SPSS analysis for PhD thesis',
    'MATLAB analysis',
    'Scopus journal publication',
    'SCI journal publication',
    'IEEE paper publication',
    'PubMed publication',
    'ABDC journal publication',
    'Thesis editing and proofreading',
    'Academic editing service India',
    'LaTeX formatting',
    'APA MLA Harvard referencing',
    'ANSYS simulation',
    'CFD analysis',
    'Zero plagiarism academic writing',
    'iThenticate plagiarism report',
    'AI detection free academic content',
    'Literature review writing',
    'Research methodology writing',
    'Academic research consultancy India',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Academic Research Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Thesis Writing Service' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'PhD Synopsis Writing' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Statistical Analysis (SPSS / MATLAB / R)' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Research Paper Writing' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Journal Publication Support (Scopus / SCI / IEEE / PubMed)' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Thesis Editing & Proofreading' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Dissertation Writing' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Literature Review Writing' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Research Methodology Writing' } },
    ],
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: 'Alpha Academic Research Consultants',
  url: `${SITE_URL}/`,
  inLanguage: 'en-IN',
  publisher: { '@id': `${SITE_URL}/#organization` },
};

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white">
      {/* Analytics (GA4 + Clarity), mobile viewport meta, SPA page-view tracking */}
      <Analytics />

      {/* Scroll to top of page on every route change */}
      <ScrollToTop />

      {/* Exit-intent popup (desktop only — fires on mouse leaving viewport) */}
      <ExitIntentPopup />

      {/* Site-wide structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(websiteJsonLd) }}
      />

      {/* Header */}
      <header className="bg-white/95 backdrop-blur border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3" aria-label="Alpha Research home">
              <LogoMark className="h-14 w-auto shrink-0" />
              <Wordmark className="h-11 w-auto" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex gap-7 text-[0.95rem]" aria-label="Main">
              <Link to="/" className={`transition ${location.pathname === '/' ? 'text-teal-800 font-semibold underline decoration-emerald-500 decoration-2 underline-offset-[10px]' : 'text-slate-600 hover:text-teal-800'}`}>Home</Link>
              <Link to="/about" className={`transition ${location.pathname === '/about' ? 'text-teal-800 font-semibold underline decoration-emerald-500 decoration-2 underline-offset-[10px]' : 'text-slate-600 hover:text-teal-800'}`}>About Us</Link>
              <Link to="/what-we-do" className={`transition ${location.pathname === '/what-we-do' ? 'text-teal-800 font-semibold underline decoration-emerald-500 decoration-2 underline-offset-[10px]' : 'text-slate-600 hover:text-teal-800'}`}>What We Do</Link>
              <Link to="/services" className={`transition ${location.pathname === '/services' || location.pathname.startsWith('/services/') ? 'text-teal-800 font-semibold underline decoration-emerald-500 decoration-2 underline-offset-[10px]' : 'text-slate-600 hover:text-teal-800'}`}>Services</Link>
              <Link to="/pricing" className={`transition ${location.pathname === '/pricing' ? 'text-teal-800 font-semibold underline decoration-emerald-500 decoration-2 underline-offset-[10px]' : 'text-slate-600 hover:text-teal-800'}`}>Pricing</Link>
              <Link to="/blog" className={`transition ${location.pathname.startsWith('/blog') ? 'text-teal-800 font-semibold underline decoration-emerald-500 decoration-2 underline-offset-[10px]' : 'text-slate-600 hover:text-teal-800'}`}>Blog</Link>
              <Link to="/contact" className={`transition ${location.pathname === '/contact' ? 'text-teal-800 font-semibold underline decoration-emerald-500 decoration-2 underline-offset-[10px]' : 'text-slate-600 hover:text-teal-800'}`}>Contact Us</Link>
            </nav>

            <div className="flex items-center gap-4">
              <Link
                to="/enquire"
                onClick={() => trackEvent('cta_click', { cta: 'enquire', source: 'header' })}
                className="group hidden md:inline-flex items-center gap-2 rounded-md bg-teal-600 px-5 py-2.5 font-semibold text-white text-sm whitespace-nowrap transition-colors hover:bg-teal-800"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden text-slate-700 hover:text-teal-800 p-1"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="lg:hidden mt-4 pb-4 flex flex-col gap-4" aria-label="Mobile">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-teal-600 transition">Home</Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-teal-600 transition">About Us</Link>
              <Link to="/what-we-do" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-teal-600 transition">What We Do</Link>
              <Link to="/services" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-teal-600 transition">Services</Link>
              <Link to="/pricing" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-teal-600 transition">Pricing</Link>
              <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-teal-600 transition">Blog</Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-teal-600 transition">Contact Us</Link>
              <Link
                to="/enquire"
                onClick={() => {
                  setMobileMenuOpen(false);
                  trackEvent('cta_click', { cta: 'enquire', source: 'mobile_menu' });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-600 px-4 py-2.5 font-semibold text-white text-sm hover:bg-teal-800 transition"
              >
                Enquire Now <ArrowRight className="w-4 h-4" />
              </Link>
            </nav>
          )}
        </div>
      </header>

      {/* Back-to-previous-page bar (hidden on home) */}
      <BackBar />

      {/* Page Content */}
      <main id="main-content" className="pb-16 md:pb-0">
        <Outlet />
      </main>

      {/* Floating WhatsApp + Go-to-top buttons on every page */}
      <WhatsAppButton />
      <BackToTop />

      {/* Sticky mobile bottom bar — WhatsApp + Enquire (hidden on md+) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 border-t-2 border-slate-200 shadow-2xl">
        <a
          href="https://wa.me/917306541212"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('contact_whatsapp', { source: 'mobile_bottom_bar' })}
          className="flex items-center justify-center gap-2 py-4 bg-[#1f8f4e] text-white font-semibold text-sm hover:bg-[#187a42] transition"
        >
          <MessageCircle size={18} />
          WhatsApp Us
        </a>
        <Link
          to="/enquire"
          onClick={() => trackEvent('cta_click', { cta: 'enquire', source: 'mobile_bottom_bar' })}
          className="flex items-center justify-center gap-2 py-4 bg-teal-900 text-white font-semibold text-sm hover:bg-teal-950 transition"
        >
          <FileText size={18} />
          Enquire Now
        </Link>
      </div>

      {/* Footer */}
      <footer className="bg-teal-950 text-white py-14 border-t-4 border-emerald-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <LogoMark dark className="h-12 w-auto shrink-0" />
                <Wordmark dark className="h-10 w-auto" />
              </div>
              <p className="text-slate-300 text-sm mb-3">
                Premier academic research consultancy led by IIM & IIT alumni
              </p>
              <div className="flex flex-col gap-1">
                <a href="mailto:info@alpharesearch.study" className="text-emerald-300 hover:text-emerald-200 text-sm">info@alpharesearch.study</a>
                <a href="tel:+917306541212" className="text-emerald-300 hover:text-emerald-200 text-sm">+91 730 654 1212</a>
              </div>
            </div>
            <div>
              <h4 className="font-serif text-lg font-semibold mb-4 text-emerald-200">Services</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><Link to="/services/statistical-analysis" className="hover:text-emerald-300 transition">Statistical Analysis</Link></li>
                <li><Link to="/services/dissertation-writing" className="hover:text-emerald-300 transition">Dissertation Writing</Link></li>
                <li><Link to="/services/manuscript-writing" className="hover:text-emerald-300 transition">Manuscript Writing</Link></li>
                <li><Link to="/services/formatting" className="hover:text-emerald-300 transition">Formatting (APA/MLA/IEEE)</Link></li>
                <li><Link to="/services/research-methodology" className="hover:text-emerald-300 transition">Research Methodology</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-lg font-semibold mb-4 text-emerald-200">Resources</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><Link to="/journals/scopus" className="hover:text-emerald-300 transition">Scopus Journals</Link></li>
                <li><Link to="/journals/sci" className="hover:text-emerald-300 transition">SCI Journals</Link></li>
                <li><Link to="/formats/latex" className="hover:text-emerald-300 transition">LaTeX Formatting</Link></li>
                <li><Link to="/tools/matlab" className="hover:text-emerald-300 transition">MATLAB Services</Link></li>
                <li><Link to="/tools/spss" className="hover:text-emerald-300 transition">SPSS Analysis</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-lg font-semibold mb-4 text-emerald-200">Company</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><Link to="/about" className="hover:text-emerald-300 transition">About Us</Link></li>
                <li><Link to="/what-we-do" className="hover:text-emerald-300 transition">What We Do</Link></li>
                <li><Link to="/services" className="hover:text-emerald-300 transition">Our Services</Link></li>
                <li><Link to="/pricing" className="hover:text-emerald-300 transition">Pricing</Link></li>
                <li><Link to="/blog" className="hover:text-emerald-300 transition">Blog</Link></li>
                <li><Link to="/blog/locations" className="hover:text-emerald-300 transition">Locations</Link></li>
                <li><Link to="/contact" className="hover:text-emerald-300 transition">Contact</Link></li>
              </ul>
            </div>
          </div>
          {/* Popular locations — site-wide backlinks to key city pages */}
          <div className="border-t border-white/10 pt-8 mb-8">
            <h4 className="font-bold mb-4 text-sm">Popular Locations</h4>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-300">
              {[
                ['Chennai', 'chennai'], ['Coimbatore', 'coimbatore'], ['Bengaluru', 'bengaluru'],
                ['Hyderabad', 'hyderabad'], ['Kochi', 'kochi'], ['Mumbai', 'mumbai'],
                ['New Delhi', 'new-delhi'], ['Kolkata', 'kolkata'], ['Pune', 'pune'],
                ['Dubai', 'dubai'], ['Abu Dhabi', 'abu-dhabi'], ['Doha', 'doha'],
                ['Riyadh', 'riyadh'], ['London', 'london'], ['New York', 'new-york'],
                ['Berlin', 'berlin'], ['Sydney', 'sydney'],
              ].map(([name, slug]) => (
                <Link key={slug} to={`/blog/locations/${slug}`} className="hover:text-emerald-300 transition">{name}</Link>
              ))}
              <Link to="/blog/locations" className="text-emerald-300 font-semibold hover:text-emerald-200 transition">All locations →</Link>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <div className="flex justify-center mb-6">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-emerald-200 transition"
              >
                ↑ Back to top
              </button>
            </div>
            <p className="text-center text-sm text-slate-300 mb-2">
              &copy; 2026 Alpha Academic Research Consultants. All rights reserved.
            </p>
            <p className="text-center text-xs text-slate-400">
              A venture of Olasco Ventures India Pvt. Ltd.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
