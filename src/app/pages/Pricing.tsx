import { useState } from 'react';
import { ArrowRight, CheckCircle, FileCheck, ShieldCheck, RefreshCw } from 'lucide-react';
import { Seo } from '../components/Seo';
import { QuoteModal } from '../components/QuoteModal';

interface Service {
  name: string;
  /** Starting price in Indian Rupees (base currency). */
  priceINR: number;
  wordLimit?: string;
  features: string[];
  revisionAfterCerts?: boolean; // true = Unlimited Revisions goes after the cert rows
}

interface Category {
  label: string;
  headerBg: string;
  cardBg: string;
  border: string;
  buttonClass: string;
  services: Service[];
}

/* ── Currencies ────────────────────────────────────────────────────────────
   Prices are stored once in INR and converted on the fly. `perInr` is how many
   units of the currency equal ₹1; `step` rounds converted prices to a tidy
   number so visitors never see figures like "$204.55". Rates are indicative. */
interface Currency {
  code: string;
  label: string;
  symbol: string;
  perInr: number;
  step: number;
  locale: string;
}

const CURRENCIES: Currency[] = [
  { code: 'INR', label: '₹ INR', symbol: '₹', perInr: 1, step: 100, locale: 'en-IN' },
  { code: 'AED', label: 'AED', symbol: 'AED ', perInr: 1 / 24, step: 10, locale: 'en-US' },
  { code: 'GBP', label: '£ GBP', symbol: '£', perInr: 1 / 112, step: 5, locale: 'en-GB' },
  { code: 'USD', label: '$ USD', symbol: '$', perInr: 1 / 88, step: 5, locale: 'en-US' },
  { code: 'EUR', label: '€ EUR', symbol: '€', perInr: 1 / 95, step: 5, locale: 'en-IE' },
];

function formatPrice(inr: number, cur: Currency): string {
  const raw = inr * cur.perInr;
  const rounded = Math.max(cur.step, Math.round(raw / cur.step) * cur.step);
  return `${cur.symbol}${rounded.toLocaleString(cur.locale)}`;
}

const categories: Category[] = [
  {
    label: 'Thesis & Dissertation',
    headerBg: 'bg-teal-600',
    cardBg: 'bg-teal-50',
    border: 'border-teal-200',
    buttonClass: 'bg-teal-600 hover:bg-teal-700 text-white',
    services: [
      // sorted low → high
      {
        name: 'PhD Synopsis',
        priceINR: 8000,
        wordLimit: 'Up to 2,500 words',
        features: [
          'Research gap analysis',
          'Objectives & scope',
          'Methodology outline',
          'Expected outcomes & contribution',
          'Unlimited Revisions**',
        ],
      },
      {
        name: 'Statistical Analysis',
        priceINR: 10000,
        features: [
          'Statistical tool selection',
          'Data cleaning & coding',
          'Result tables & figures',
          'Written interpretation & discussion',
        ],
      },
      {
        name: 'Full Thesis Support',
        priceINR: 60000,
        wordLimit: 'Up to 15,000 words',
        features: [
          'Chapter-wise delivery',
          'Statistical analysis included',
          'Research gap & literature review',
          'Referencing (APA / MLA / IEEE)',
        ],
        revisionAfterCerts: true,
      },
      {
        name: 'Dissertation Writing',
        priceINR: 60000,
        wordLimit: 'Up to 15,000 words',
        features: [
          'All chapters covered',
          'Statistical analysis included',
          'Comprehensive referencing',
          'Structured chapter-wise delivery',
        ],
        revisionAfterCerts: true,
      },
    ],
  },
  {
    label: 'Research, Writing & Publication',
    headerBg: 'bg-emerald-600',
    cardBg: 'bg-emerald-50',
    border: 'border-emerald-200',
    buttonClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    services: [
      // sorted low → high
      {
        name: 'Research Methodology',
        priceINR: 6000,
        features: [
          'Research design & approach',
          'Methodology chapter writing',
          'Survey / questionnaire design',
          'Sampling strategy & justification',
          'Unlimited Revisions**',
        ],
      },
      {
        name: 'Literature Review',
        priceINR: 8000,
        features: [
          'Comprehensive source search',
          'Critical analysis & synthesis',
          'Thematic / chronological structure',
          'Referencing (APA / MLA / IEEE)',
          'Unlimited Revisions**',
        ],
      },
      {
        name: 'Research Paper Writing',
        priceINR: 18000,
        features: [
          'Topic & research gap analysis',
          'Structured paper with abstract',
          'Data analysis & results',
          'Journal-ready formatting',
          'Unlimited Revisions**',
        ],
      },
      {
        name: 'Journal Article Preparation',
        priceINR: 18000,
        features: [
          'Article structuring & flow',
          'Abstract, keywords & introduction',
          'Methodology, results & discussion',
          'Target journal formatting',
          'Unlimited Revisions**',
        ],
      },
    ],
  },
  {
    label: 'Editing, Proofreading & Journal Support',
    headerBg: 'bg-cyan-600',
    cardBg: 'bg-cyan-50',
    border: 'border-cyan-200',
    buttonClass: 'bg-cyan-600 hover:bg-cyan-700 text-white',
    services: [
      // sorted low → high
      {
        name: 'Journal Publication Support',
        priceINR: 3000,
        features: [
          'Journal selection guidance',
          'Manuscript submission support',
          'Peer review response drafting',
          'Scopus / SCI / IEEE / PubMed',
        ],
      },
      {
        name: 'Thesis Editing & Proofreading',
        priceINR: 3500,
        features: [
          'Language, grammar & style',
          'Structure, clarity & flow',
          'Reference & citation formatting',
          'Consistency & academic tone check',
        ],
      },
    ],
  },
];

function FeatureRow({ icon, text }: { icon: React.ReactNode; text: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-xs text-gray-700">
      <span className="shrink-0 mt-0.5">{icon}</span>
      <span>{text}</span>
    </li>
  );
}

function ServiceCard({
  s,
  cat,
  currency,
  onGetQuote,
}: {
  s: Service;
  cat: Category;
  currency: Currency;
  onGetQuote: (name: string, priceLabel: string) => void;
}) {
  const check = <CheckCircle size={12} className="text-teal-500" />;
  const fileCk = <FileCheck size={12} className="text-teal-600" />;
  const shield = <ShieldCheck size={12} className="text-teal-600" />;

  const priceLabel = formatPrice(s.priceINR, currency);

  return (
    <div className={`${cat.cardBg} border-2 ${cat.border} rounded-2xl p-5 flex flex-col hover:shadow-md transition`}>
      {/* Name */}
      <h3 className="font-bold text-slate-900 text-base mb-3 leading-snug">{s.name}</h3>

      {/* Price */}
      <div className="mb-4">
        <span className="text-xs text-slate-400 block mb-0.5">Starting from</span>
        <span className="text-2xl font-bold text-teal-700">
          {priceLabel}<sup className="text-sm font-semibold text-slate-500 ml-0.5">*</sup>
        </span>
      </div>

      {/* Feature list */}
      <ul className="space-y-2 flex-1">
        {/* Word count limit (if any) */}
        {s.wordLimit && (
          <FeatureRow icon={check} text={s.wordLimit} />
        )}

        {/* Regular features (already includes "Unlimited Revisions**" for non-thesis services) */}
        {s.features.map((f, fi) => (
          <FeatureRow
            key={fi}
            icon={check}
            text={
              f === 'Unlimited Revisions**'
                ? <span>Unlimited Revisions<sup className="font-bold">**</sup></span>
                : f
            }
          />
        ))}

        {/* Certificates — always shown */}
        <FeatureRow icon={fileCk} text="Plagiarism / Similarity Index Certificate" />
        <FeatureRow icon={shield} text="AI Index Certificate (iThenticate Reports)" />

        {/* Unlimited Revisions after certs — only for Full Thesis & Dissertation (highlighted) */}
        {s.revisionAfterCerts && (
          <li className="flex items-center gap-2 bg-white border border-amber-200 rounded-xl px-3 py-2 mt-1">
            <RefreshCw size={13} className="text-amber-500 shrink-0" />
            <span className="text-xs font-bold text-amber-700">
              Unlimited Revisions<sup className="text-amber-500 font-bold">**</sup>
            </span>
          </li>
        )}
      </ul>

      {/* CTA — opens the quote popup (no page redirect) */}
      <button
        type="button"
        onClick={() => onGetQuote(s.name, priceLabel)}
        className={`mt-5 w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition ${cat.buttonClass} group`}
      >
        Get Quote <ArrowRight size={14} className="group-hover:translate-x-1 transition" />
      </button>
    </div>
  );
}

export function Pricing() {
  const [currency, setCurrency] = useState<Currency>(CURRENCIES[0]);
  const [quote, setQuote] = useState<{ name: string; priceLabel?: string } | null>(null);

  const openQuote = (name: string, priceLabel?: string) => setQuote({ name, priceLabel });

  return (
    <div className="min-h-screen">
      <Seo
        title="Pricing | Thesis Writing & Research Services Cost India | Alpha Research"
        description="Transparent starting prices: thesis writing from ₹60,000, statistical analysis from ₹10,000, PhD synopsis from ₹8,000, journal publication support from ₹3,000. Zero plagiarism, iThenticate certified. Get a free quote today."
        keywords={[
          'thesis writing cost India',
          'PhD thesis writing price India',
          'research paper writing price',
          'journal publication service cost',
          'thesis statistics cost India',
          'dissertation writing price India',
          'PhD synopsis writing cost',
          'academic research service fees India',
          'how much does thesis writing cost',
          'Scopus publication service price',
          'statistical analysis fee for PhD',
        ]}
      />

      {/* Hero */}
      <section className="bg-teal-900 text-white border-b-4 border-emerald-500 py-12 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Service Pricing</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Transparent starting prices — final quote after a free consultation.
            No hidden charges, no surprises.
          </p>
        </div>
      </section>

      {/* Currency selector */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-center gap-3">
          <span className="text-sm font-semibold text-slate-600">Show prices in:</span>
          <div className="inline-flex flex-wrap justify-center gap-1.5 bg-slate-100 rounded-full p-1.5">
            {CURRENCIES.map((c) => {
              const active = c.code === currency.code;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrency(c)}
                  aria-pressed={active}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${
                    active
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-teal-700 hover:bg-white'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {categories.map((cat, ci) => (
            <div key={ci}>
              <div className={`inline-flex items-center ${cat.headerBg} text-white text-xs font-bold uppercase tracking-widest px-5 py-2 rounded-full mb-6`}>
                {cat.label}
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {cat.services.map((s, si) => (
                  <ServiceCard key={si} s={s} cat={cat} currency={currency} onGetQuote={openQuote} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footnotes */}
      <section className="bg-slate-50 border-t border-slate-200 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-sm text-slate-600">
            <sup className="font-bold text-slate-500 text-xs">*</sup>{' '}
            <strong>Pricing varies</strong> according to word count, time required for the
            research, subject matter expertise level, complexity of the topic, and specific
            client requirements. All prices are indicative starting points — a precise quote
            will be provided after a free consultation.
          </p>
          <p className="text-sm text-slate-600">
            <sup className="font-bold text-slate-500 text-xs">**</sup>{' '}
            Unlimited revisions apply <strong>only when the revision is in par with the
            original client requirements</strong>. New content, additional chapters, or scope
            changes beyond the original brief will require extra payment.
          </p>
          <p className="text-xs text-slate-400 pt-1">
            Foreign-currency amounts are indicative and converted from INR at approximate rates;
            billing is in INR unless otherwise agreed. All deliverables are 100% original,
            human-written, and fully confidential. Plagiarism and AI index certificates are
            provided via iThenticate reports.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-teal-600 rounded-3xl p-8 md:p-12 text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Not sure which service fits your need?
            </h2>
            <p className="text-white/90 text-sm md:text-base mb-6 leading-relaxed">
              Describe your requirement and we'll give you a precise quote — no obligation,
              fully confidential.
            </p>
            <button
              type="button"
              onClick={() => openQuote('General enquiry — need guidance')}
              className="inline-flex items-center gap-2 bg-white text-teal-600 px-8 py-4 rounded-xl font-bold hover:shadow-xl transition group"
            >
              Get a Free Quote
              <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
            </button>
          </div>
        </div>
      </section>

      {/* Quote popup */}
      <QuoteModal
        open={quote !== null}
        serviceName={quote?.name ?? ''}
        priceLabel={quote?.priceLabel}
        onClose={() => setQuote(null)}
      />
    </div>
  );
}
