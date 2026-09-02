import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'What thesis assistance and thesis preparation help do you provide?',
    a: 'Alpha Research offers complete thesis assistance — from topic selection and synopsis preparation to full chapter writing, statistical analysis (SPSS, MATLAB, R), editing, and journal-ready formatting. Every deliverable is 100% human-written with zero plagiarism and iThenticate AI and similarity index certificates.',
  },
  {
    q: 'Which is the best thesis writing service in India?',
    a: 'Alpha Research is widely recognised as one of the most trusted thesis writing services in India, led by IIM & IIT alumni under Olasco Ventures India Pvt. Ltd. We offer end-to-end PhD and Masters thesis support — all chapters, statistical analysis, iThenticate reports, and unlimited revisions within scope — across engineering, management, medical, and social science disciplines.',
  },
  {
    q: 'How does your journal publication help work?',
    a: 'Our journal publication support covers journal selection, manuscript preparation, formatting to journal guidelines, submission, and peer-review response handling. We support publication in Scopus, SCI/SCIE, IEEE, PubMed, and ABDC indexed journals — with iThenticate plagiarism and AI reports included.',
  },
  {
    q: 'How to publish a research paper in a Scopus indexed journal from India?',
    a: 'Alpha Research provides a step-by-step Scopus publication service: (1) journal selection matching your domain and impact factor target, (2) manuscript preparation and language editing, (3) formatting to Scopus journal guidelines, (4) submission support, and (5) peer-review response drafting until acceptance. We have helped hundreds of scholars from India publish in Scopus journals.',
  },
  {
    q: 'Can you help with thesis statistics and data analysis?',
    a: 'Absolutely. Our expert statisticians handle PhD thesis data analysis using SPSS, AMOS, MATLAB, R, and Python — covering descriptive statistics, regression, ANOVA, SEM, factor analysis, and more — with publication-quality tables, figures, and written interpretation delivered in 3–5 days.',
  },
  {
    q: 'Do you guarantee zero plagiarism and zero AI detection?',
    a: 'Yes. All content is original and human-written. Every deliverable includes an iThenticate similarity index report and an AI detection certificate — so your thesis, research paper, or manuscript is fully authentic and passes university and journal checks.',
  },
  {
    q: 'How much does thesis writing assistance cost in India?',
    a: 'Full thesis support (up to 15,000 words) starts from ₹60,000. Statistical analysis starts from ₹10,000. PhD synopsis writing starts from ₹8,000. Research paper writing starts from ₹18,000. Journal publication support starts from ₹3,000. All prices are indicative — visit our Pricing page for full details or contact us for a free personalised quote.',
  },
  {
    q: 'Is it legal to get help with a research paper or thesis in India?',
    a: 'Academic research consultation, statistical analysis, editing, and publication guidance are entirely legal. We assist with structuring, analysis, language, and formatting — the intellectual direction, research idea, and ownership of your work remain entirely yours.',
  },
  {
    q: 'How quickly can you deliver? Do you offer express turnaround?',
    a: 'Yes. We offer 48-hour express delivery for urgent requirements, including on weekends. Standard turnaround: 3–5 days for statistical analysis, 5–10 days for research papers and journal manuscripts, 10–15 days for full thesis support.',
  },
  {
    q: 'Do you support international students — UAE, UK, USA, Australia?',
    a: 'Yes. We serve PhD and Masters scholars across India and 8+ countries including UAE, Qatar, Saudi Arabia, UK, USA, Australia, Germany, and Austria — with 24/7 WhatsApp support and delivery to any time zone.',
  },
  {
    q: 'What subjects and domains does Alpha Research cover?',
    a: 'We cover all major research domains: Engineering (Mechanical, Civil, CS, Electronics, Electrical, Aerospace), Management (Finance, HR, Marketing, Operations), Medical (MD, MS, MDS), Pharmacy, Nursing, Social Sciences, Economics, Mathematics, Computer Applications, and Biotechnology — across all Indian universities and international institutions.',
  },
  {
    q: 'How do I get started with Alpha Research?',
    a: 'Fill in our Enquire Now form with your requirement, subject area, and deadline — or WhatsApp us directly at +91 730 654 1212. Our team will respond within a few hours with a free consultation and personalised quote. No advance payment required to receive a quote.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg md:text-2xl text-gray-600">
            Thesis assistance, dissertation help, manuscript preparation & journal publication
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div key={i} className="border-2 border-teal-100 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left hover:bg-teal-50 transition"
                aria-expanded={open === i}
              >
                <h3 className="font-bold text-gray-900">{faq.q}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-teal-600 flex-shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`}
                />
              </button>
              {open === i && (
                <div className="px-5 md:px-6 pb-5 md:pb-6 text-gray-700 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
