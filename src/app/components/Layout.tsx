import { Outlet, Link, useLocation } from 'react-router';
import { Menu, X, ArrowRight, Zap, MessageCircle, FileText } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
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
  logo: `${SITE_URL}/og-image.svg`,
  image: `${SITE_URL}/og-image.svg`,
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

const LOGO_SRC = 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400';

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [urgencyDismissed, setUrgencyDismissed] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white">
      {/* Analytics (GA4 + Clarity), mobile viewport meta, SPA page-view tracking */}
      <Analytics />

      {/* Scroll to top of page on every route change */}
      <ScrollToTop />

      {/* Exit-intent popup (desktop only — fires on mouse leaving viewport) */}
      <ExitIntentPopup />

      {/* Urgency banner — 48-hr express delivery */}
      {!urgencyDismissed && (
        <div className="bg-amber-500 text-white px-4 py-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-medium flex-1 justify-center flex-wrap">
            <Zap size={15} className="shrink-0" />
            <span>
              Submission deadline approaching?&nbsp;
              <strong>48-hour express delivery available</strong> — even on weekends.
            </span>
            <Link
              to="/enquire"
              className="bg-white text-amber-600 font-bold text-xs px-3 py-1 rounded-lg hover:bg-amber-50 transition shrink-0"
            >
              Get Express Help
            </Link>
          </div>
          <button
            onClick={() => setUrgencyDismissed(true)}
            aria-label="Dismiss banner"
            className="text-white/80 hover:text-white transition shrink-0"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Site-wide structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-lg shrink-0">
                <ImageWithFallback src={LOGO_SRC} alt="Alpha Research — Academic Content & Journal Publication Consultancy logo" width={48} height={48} className="w-full h-full object-cover" />
              </div>
              <div className="leading-tight">
                <div className="text-2xl text-slate-900" style={{ fontFamily: "'Merriweather', serif", fontWeight: 900 }}>
                  Alpha <span className="text-teal-700">Research</span>
                </div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-teal-700 font-semibold">
                  Academic Excellence Guaranteed
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-8">
              <Link to="/" className={`transition ${location.pathname === '/' ? 'text-teal-600 font-semibold' : 'text-gray-700 hover:text-teal-600'}`}>Home</Link>
              <Link to="/what-we-do" className={`transition ${location.pathname === '/what-we-do' ? 'text-teal-600 font-semibold' : 'text-gray-700 hover:text-teal-600'}`}>What We Do</Link>
              <Link to="/services" className={`transition ${location.pathname === '/services' || location.pathname.startsWith('/services/') ? 'text-teal-600 font-semibold' : 'text-gray-700 hover:text-teal-600'}`}>Services</Link>
              <Link to="/blog" className={`transition ${location.pathname.startsWith('/blog') ? 'text-teal-600 font-semibold' : 'text-gray-700 hover:text-teal-600'}`}>Blog</Link>
              <Link to="/pricing" className={`transition ${location.pathname === '/pricing' ? 'text-teal-600 font-semibold' : 'text-gray-700 hover:text-teal-600'}`}>Pricing</Link>
              <Link to="/about" className={`transition ${location.pathname === '/about' ? 'text-teal-600 font-semibold' : 'text-gray-700 hover:text-teal-600'}`}>About</Link>
              <Link to="/contact" className={`transition ${location.pathname === '/contact' ? 'text-teal-600 font-semibold' : 'text-gray-700 hover:text-teal-600'}`}>Contact</Link>
            </nav>

            <div className="flex items-center gap-4">
              <Link
                to="/enquire"
                onClick={() => trackEvent('cta_click', { cta: 'enquire', source: 'header' })}
                className="group fx-glow-double fx-breathe hidden md:inline-flex items-center gap-2 rounded-lg bg-teal-800 px-4 sm:px-6 py-2 font-semibold text-white text-sm sm:text-base whitespace-nowrap ring-1 ring-teal-500/40 transition-colors duration-300 hover:bg-teal-900"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-gray-700 hover:text-teal-600"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-teal-600 transition">Home</Link>
              <Link to="/what-we-do" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-teal-600 transition">What We Do</Link>
              <Link to="/services" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-teal-600 transition">Services</Link>
              <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-teal-600 transition">Blog</Link>
              <Link to="/pricing" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-teal-600 transition">Pricing</Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-teal-600 transition">About</Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-teal-600 transition">Contact</Link>
              <Link
                to="/enquire"
                onClick={() => {
                  setMobileMenuOpen(false);
                  trackEvent('cta_click', { cta: 'enquire', source: 'mobile_menu' });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-800 px-4 py-2.5 font-semibold text-white text-sm ring-1 ring-teal-500/40 hover:bg-teal-900 transition"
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
          className="flex items-center justify-center gap-2 py-4 bg-green-500 text-white font-semibold text-sm hover:bg-green-600 transition"
        >
          <MessageCircle size={18} />
          WhatsApp Us
        </a>
        <Link
          to="/enquire"
          onClick={() => trackEvent('cta_click', { cta: 'enquire', source: 'mobile_bottom_bar' })}
          className="flex items-center justify-center gap-2 py-4 bg-teal-600 text-white font-semibold text-sm hover:bg-teal-700 transition"
        >
          <FileText size={18} />
          Enquire Now
        </Link>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg shrink-0">
                  <ImageWithFallback src={LOGO_SRC} alt="Alpha Research — Academic Content & Journal Publication Consultancy logo" width={48} height={48} className="w-full h-full object-cover" />
                </div>
                <div className="leading-tight">
                  <h3 className="text-lg" style={{ fontFamily: "'Merriweather', serif", fontWeight: 900 }}>
                    Alpha Research
                  </h3>
                  <div className="text-[10px] tracking-[0.15em] uppercase text-teal-400 font-semibold">
                    Academic Excellence Guaranteed
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-3">
                Premier academic research consultancy led by IIM & IIT alumni
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-teal-900 text-teal-300 px-2 py-1 rounded text-xs">Zero Plagiarism</span>
                <span className="bg-teal-800 text-teal-200 px-2 py-1 rounded text-xs">Zero AI</span>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/services/statistical-analysis" className="hover:text-teal-400 transition">Statistical Analysis</Link></li>
                <li><Link to="/services/dissertation-writing" className="hover:text-teal-400 transition">Dissertation Writing</Link></li>
                <li><Link to="/services/manuscript-writing" className="hover:text-teal-400 transition">Manuscript Writing</Link></li>
                <li><Link to="/services/formatting" className="hover:text-teal-400 transition">Formatting (APA/MLA/IEEE)</Link></li>
                <li><Link to="/services/research-methodology" className="hover:text-teal-400 transition">Research Methodology</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/journals/scopus" className="hover:text-teal-400 transition">Scopus Journals</Link></li>
                <li><Link to="/journals/sci" className="hover:text-teal-400 transition">SCI Journals</Link></li>
                <li><Link to="/formats/latex" className="hover:text-teal-400 transition">LaTeX Formatting</Link></li>
                <li><Link to="/tools/matlab" className="hover:text-teal-400 transition">MATLAB Services</Link></li>
                <li><Link to="/tools/spss" className="hover:text-teal-400 transition">SPSS Analysis</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/about" className="hover:text-teal-400 transition">About Us</Link></li>
                <li><Link to="/what-we-do" className="hover:text-teal-400 transition">What We Do</Link></li>
                <li><Link to="/services" className="hover:text-teal-400 transition">Our Services</Link></li>
                <li><Link to="/pricing" className="hover:text-teal-400 transition">Pricing</Link></li>
                <li><Link to="/blog" className="hover:text-teal-400 transition">Blog</Link></li>
                <li><Link to="/blog/locations" className="hover:text-teal-400 transition">Locations</Link></li>
                <li><Link to="/contact" className="hover:text-teal-400 transition">Contact</Link></li>
              </ul>
            </div>
          </div>
          {/* Popular locations — site-wide backlinks to key city pages */}
          <div className="border-t border-gray-800 pt-8 mb-8">
            <h4 className="font-bold mb-4 text-sm">Popular Locations</h4>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-400">
              {[
                ['Chennai', 'chennai'], ['Coimbatore', 'coimbatore'], ['Bengaluru', 'bengaluru'],
                ['Hyderabad', 'hyderabad'], ['Kochi', 'kochi'], ['Mumbai', 'mumbai'],
                ['New Delhi', 'new-delhi'], ['Kolkata', 'kolkata'], ['Pune', 'pune'],
                ['Dubai', 'dubai'], ['Abu Dhabi', 'abu-dhabi'], ['Doha', 'doha'],
                ['Riyadh', 'riyadh'], ['London', 'london'], ['New York', 'new-york'],
                ['Berlin', 'berlin'], ['Sydney', 'sydney'],
              ].map(([name, slug]) => (
                <Link key={slug} to={`/blog/locations/${slug}`} className="hover:text-teal-400 transition">{name}</Link>
              ))}
              <Link to="/blog/locations" className="text-teal-400 font-semibold hover:text-teal-300 transition">All locations →</Link>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex justify-center mb-6">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal-400 hover:text-teal-300 transition"
              >
                ↑ Back to top
              </button>
            </div>
            <p className="text-center text-sm text-gray-400 mb-2">
              &copy; 2026 Alpha Academic Research Consultants. All rights reserved.
            </p>
            <p className="text-center text-xs text-gray-500">
              A venture of Olasco Ventures India Pvt. Ltd.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
