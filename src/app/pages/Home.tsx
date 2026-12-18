import { Link } from 'react-router';
import { GraduationCap, Shield, TrendingUp, Cpu, Microscope, Box, ArrowRight, CheckCircle, XCircle, Clock, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { HeroVideo } from '../components/HeroVideo';
import { trackEvent } from '../components/analytics-client';
import { Seo } from '../components/Seo';
import { FAQ } from '../components/FAQ';

const HERO_LINES = ['Your Research.', 'Our Expertise.', 'Global Impact.'];

export function Home() {
  const reduceMotion = useReducedMotion();
  return (
    <>
      <Seo
        title="Best Thesis Writing Service India | PhD Research Help | Alpha Research"
        description="Alpha Research — trusted by PhD scholars across India, UAE & UK. Expert thesis writing, statistical analysis (SPSS/MATLAB/R), research paper writing, Scopus/SCI/IEEE journal publication. Zero plagiarism, iThenticate certified. IIM & IIT alumni team."
        keywords={[
          'best thesis writing service India',
          'thesis writing service India',
          'PhD thesis help India',
          'thesis writing experts India',
          'research paper writing service India',
          'journal publication help India',
          'Scopus publication help India',
          'SCI journal paper writing',
          'IEEE publication support India',
          'statistical analysis for PhD thesis',
          'SPSS analysis for thesis India',
          'MATLAB analysis service',
          'dissertation writing service India',
          'PhD synopsis writing service',
          'academic research consultancy India',
          'zero plagiarism thesis writing',
          'zero AI detection research paper',
          'iThenticate report India',
          'thesis statistics help',
          'research methodology help India',
          'literature review writing service',
          'academic editing service India',
          'manuscript writing service India',
          'Scopus indexed journal paper',
          'PhD research guidance India',
          'thesis assistance help',
          'journal publication service',
          'thesis preparation help',
          'academic content development',
          'IIM IIT alumni research consultancy',
        ]}
      />

      {/* Hero: the original animated headline and stats, over the library-aisle video */}
      <section className="relative isolate overflow-hidden bg-teal-950 border-b-4 border-emerald-500 py-16 md:py-28">
        <HeroVideo />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2.5 md:px-6 md:py-3 rounded-full text-xs md:text-sm font-semibold mb-6 md:mb-8 ring-1 ring-emerald-300/50">
              <span className="text-emerald-200">✨ Zero Plagiarism • Zero AI Detection • 100% Human-Written Content</span>
            </div>

            <p className="font-serif text-4xl sm:text-5xl md:text-8xl font-semibold text-white mb-6 md:mb-8 leading-tight tracking-tight">
              {HERO_LINES.map((line, i) => {
                const dir = i % 2 === 0 ? -80 : 80;
                const cls = i === 2 ? 'block text-emerald-300' : 'block';
                if (reduceMotion) {
                  return (
                    <span key={i} className={cls}>
                      {line}
                    </span>
                  );
                }
                return (
                  <motion.span
                    key={i}
                    className={cls}
                    animate={{ opacity: [0, 1, 1, 0], x: [dir, 0, 0, dir] }}
                    transition={{
                      duration: 4,
                      times: [0, 0.15, 0.85, 1],
                      delay: i * 0.2,
                      repeat: Infinity,
                      repeatDelay: 0.6,
                      ease: 'easeInOut',
                    }}
                  >
                    {line}
                  </motion.span>
                );
              })}
            </p>

            <p className="text-lg sm:text-xl md:text-3xl text-slate-200 mb-8 md:mb-12 leading-relaxed">
              Complete academic research, content development, statistical analysis, and end-to-end journal publishing support by <strong className="text-white">IIM & IIT alumni</strong>.
            </p>

            <Link to="/services" className="inline-flex items-center gap-3 bg-emerald-300 text-teal-950 px-8 md:px-12 py-4 md:py-5 rounded-xl hover:bg-emerald-200 hover:shadow-2xl transition font-bold text-lg md:text-xl group">
              Explore Our Services
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition" />
            </Link>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 mt-12 md:mt-20">
              {[
                { number: '18+', label: 'Services Offered' },
                { number: '100%', label: 'Confidential Work' },
                { number: '10+', label: 'Years Combined Experience' },
                { number: '100%', label: 'Original Content' },
                { number: '24/7', label: 'Expert Support' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl ring-1 ring-white/20">
                  <div className="text-4xl font-bold text-emerald-300 mb-2">{stat.number}</div>
                  <div className="text-slate-200 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Intro: what we do, how to start, and the four guarantees */}
      <section className="bg-paper border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-center">
          <div>
            <h1 className="text-[2.25rem] sm:text-5xl lg:text-[3.4rem] leading-[1.06] font-semibold text-teal-950 mb-6">
              PhD thesis, statistics and journal publication support
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl mb-8">
              Alpha Research helps PhD and Masters scholars across India and abroad plan, analyse, write up and publish
              their research: synopsis, SPSS and R analysis, chapters, editing, and Scopus, SCI and IEEE submissions.
              Our team is led by IIM and IIT alumni.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/enquire"
                onClick={() => trackEvent('cta_click', { cta: 'quote', source: 'home_intro' })}
                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-800 text-white px-6 py-3 rounded-md font-semibold transition"
              >
                Get a free quote <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/917306541212"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('contact_whatsapp', { source: 'home_intro' })}
                className="inline-flex items-center gap-2 bg-[#148543] hover:bg-[#0e6e36] text-white px-6 py-3 rounded-md font-semibold transition"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="bg-white border border-slate-200 border-t-[3px] border-t-teal-900 shadow-[0_18px_40px_-28px_rgba(20,38,79,0.5)]">
            <p className="px-6 sm:px-8 pt-5 pb-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Included with every order
            </p>
            <dl className="px-6 sm:px-8 pb-2">
              {[
                { figure: 'iThenticate', detail: 'Similarity and AI-detection report with every deliverable' },
                { figure: 'Scopus · SCI', detail: 'Plus IEEE, PubMed and ABDC journal submissions' },
                { figure: '48 hrs', detail: 'Express delivery when the deadline is close' },
                { figure: '20+', detail: 'Disciplines covered, with subject experts on call 24/7' },
              ].map(({ figure, detail }) => (
                <div
                  key={figure}
                  className="grid grid-cols-[7.5rem_1fr] sm:grid-cols-[9rem_1fr] gap-4 items-baseline py-4 border-t border-slate-200"
                >
                  <dt className="font-serif text-[1.35rem] sm:text-[1.5rem] leading-tight font-semibold text-teal-950">
                    {figure}
                  </dt>
                  <dd className="text-[0.98rem] leading-snug text-slate-600">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">Why Choose Alpha Research?</h2>
            <p className="text-lg md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Your trusted partner for world-class academic research excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: GraduationCap,
                title: 'Led by IIM & IIT Alumni',
                description: 'Founded and operated by distinguished alumni from Indian Institute of Management and Indian Institute of Technology, ensuring top-tier academic expertise.',
                color: 'bg-teal-600',
                bg: 'bg-teal-50'
              },
              {
                icon: Shield,
                title: 'Zero Plagiarism & Zero AI',
                description: 'Guaranteed 100% original, human-written content with zero plagiarism and zero AI detection. Every piece is crafted by expert researchers.',
                color: 'bg-emerald-600',
                bg: 'bg-emerald-50'
              },
              {
                icon: TrendingUp,
                title: 'Top Journal Publications',
                description: 'Expert support for publishing in Scopus, SCI, ABDC, IEEE, PubMed, and other reputed indexed journals worldwide.',
                color: 'bg-cyan-600',
                bg: 'bg-cyan-50',
                links: [
                  { name: 'Scopus', url: '/journals/scopus' },
                  { name: 'SCI/SCIE', url: '/journals/sci' },
                  { name: 'IEEE', url: '/journals/ieee' },
                  { name: 'PubMed', url: '/journals/pubmed' },
                  { name: 'ABDC', url: '/journals/abdc' }
                ]
              },
              {
                icon: Microscope,
                title: 'Multi-Domain Expertise',
                description: 'Comprehensive research support across Engineering, Management, Medical, Finance, Architecture, and more.',
                color: 'bg-teal-700',
                bg: 'bg-teal-50'
              },
              {
                icon: Box,
                title: 'Engineering Specializations',
                description: 'Expert support across Mechanical, Thermal, Computer Science, Aerospace, Civil, Electrical, and all engineering domains.',
                color: 'bg-emerald-700',
                bg: 'bg-emerald-50'
              },
              {
                icon: Cpu,
                title: 'Advanced Tools & Formats',
                description: 'Expertise in LaTeX, ANSYS, CFD, Simulink, MATLAB, SPSS, and all professional formatting standards.',
                color: 'bg-cyan-700',
                bg: 'bg-cyan-50',
                links: [
                  { name: 'LaTeX', url: '/formats/latex' },
                  { name: 'ANSYS', url: '/tools/ansys' },
                  { name: 'MATLAB', url: '/tools/matlab' },
                  { name: 'SPSS', url: '/tools/spss' }
                ]
              }
            ].map((item, index) => (
              <div key={index} className={`${item.bg} p-8 rounded-lg border border-slate-200 hover:border-teal-300 transition-colors`}>
                <div className={`${item.color} w-12 h-12 rounded-md flex items-center justify-center mb-5`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">{item.description}</p>
                {item.links && (
                  <div className="flex flex-wrap gap-2">
                    {item.links.map((link, linkIndex) => (
                      <Link
                        key={linkIndex}
                        to={link.url}
                        className="text-xs bg-white px-3 py-1.5 rounded-full text-teal-700 hover:bg-teal-100 transition font-semibold border border-teal-300"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-16 md:py-24 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">Our Core Services</h2>
            <p className="text-lg md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Complete research, content development, and publishing support
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { title: 'Thesis & Dissertation', desc: 'Complete PhD and Masters thesis support from synopsis to final submission', items: ['Synopsis Writing', 'Chapter Writing', 'Statistical Analysis', 'Editing & Formatting'] },
              { title: 'Research Papers', desc: 'Zero plagiarism, zero AI research papers for international journals', items: ['Original Research', 'Literature Review', 'Data Analysis', 'Journal Submission'] },
              { title: 'Journal Publication', desc: 'End-to-end support for Scopus, SCI, IEEE, PubMed publications', items: ['Journal Selection', 'Manuscript Prep', 'Peer Review Response', 'Publication Support'] }
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg border-t-4 border-teal-900 border-x border-b border-x-slate-200 border-b-slate-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.desc}</p>
                <ul className="space-y-2">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/services" className="inline-flex items-center gap-3 bg-teal-600 text-white px-10 py-4 rounded-md hover:bg-teal-800 transition font-semibold text-lg group">
              View All Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us — Comparison Table */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">How We Compare</h2>
            <p className="text-gray-600 text-lg">Alpha Research vs. freelancers vs. generic services</p>
          </div>
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-teal-100">
                  <th className="text-left py-4 px-5 text-slate-600 font-semibold w-2/5">Feature</th>
                  <th className="py-4 px-5 text-center bg-teal-900 text-white font-semibold">Alpha Research</th>
                  <th className="py-4 px-5 text-center text-slate-500 font-semibold">Freelancers</th>
                  <th className="py-4 px-5 text-center text-slate-500 font-semibold">Generic Services</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Plagiarism-Free Guarantee', us: true, free: false, gen: 'Maybe' },
                  { feature: 'Zero AI Detection', us: true, free: false, gen: 'Maybe' },
                  { feature: 'Domain-Specific Experts', us: true, free: 'Sometimes', gen: 'Maybe' },
                  { feature: 'iThenticate / Turnitin Similarity & AI Report', us: true, free: false, gen: false },
                  { feature: 'End-to-End Journal Support', us: true, free: false, gen: false },
                  { feature: 'Turnaround Commitment', us: true, free: 'Varies', gen: 'Varies' },
                  { feature: '100% Confidential', us: true, free: 'Maybe', gen: true },
                  { feature: 'Transparent Pricing', us: true, free: 'Varies', gen: false },
                  { feature: 'Post-Delivery Revisions', us: true, free: 'Paid', gen: false },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                    <td className="py-3 px-5 text-slate-700 font-medium">{row.feature}</td>
                    {[row.us, row.free, row.gen].map((val, j) => (
                      <td key={j} className={`py-3 px-5 text-center ${j === 0 ? 'bg-teal-50' : ''}`}>
                        {val === true ? (
                          <CheckCircle className="text-teal-600 mx-auto" size={18} />
                        ) : val === false ? (
                          <XCircle className="text-red-400 mx-auto" size={18} />
                        ) : (
                          <span className="text-amber-500 text-xs font-semibold">{val}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Blog / Resources Teaser */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Research Insights</h2>
              <p className="text-gray-500">Expert guides to navigate your academic journey</p>
            </div>
            <Link to="/blog" className="text-teal-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
              View all articles <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                tag: 'Synopsis',
                title: 'PhD synopsis writing: structure, objectives and methodology',
                excerpt: 'How to frame the research gap, objectives and methodology so your synopsis clears the research committee.',
                readTime: '6 min read',
                slug: 'synopsis-writing-help',
              },
              {
                tag: 'Journal publication',
                title: 'Getting published in Scopus and SCI journals',
                excerpt: 'Journal selection, manuscript preparation and responding to peer review, step by step.',
                readTime: '7 min read',
                slug: 'journal-publication-support',
              },
              {
                tag: 'Statistics',
                title: 'Thesis data analysis in SPSS, R and MATLAB',
                excerpt: 'Choosing the right statistical test for your variables and hypotheses, and reporting it the way examiners expect.',
                readTime: '6 min read',
                slug: 'thesis-data-analysis',
              },
            ].map((post, i) => (
              <Link
                key={i}
                to={`/blog/${post.slug}`}
                className="border border-slate-200 rounded-lg overflow-hidden hover:border-teal-400 transition group bg-white"
              >
                <div className="bg-emerald-500 h-1" />
                <div className="p-5">
                  <span className="inline-block bg-teal-50 text-teal-700 text-xs font-bold px-3 py-1 rounded-full mb-3">{post.tag}</span>
                  <h3 className="font-serif text-lg font-semibold text-slate-900 mb-2 leading-snug group-hover:text-teal-700 transition">{post.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400 flex items-center gap-1"><Clock size={12} />{post.readTime}</span>
                    <span className="text-teal-600 text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read more <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section (GEO / rich-result optimized) */}
      <FAQ />

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-teal-950 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-semibold mb-6">Have a deadline coming up?</h2>
          <p className="text-lg md:text-2xl mb-6 leading-relaxed">
            Send us your topic, university guidelines and deadline. A subject expert will reply with a plan and a fixed quote, usually within 2 hours.
          </p>
          <div className="flex items-center justify-center gap-3 mb-10">
            <Shield className="w-6 h-6 flex-shrink-0 text-emerald-300" />
            <span className="text-base md:text-lg text-slate-200">Original, human-written work with an iThenticate report</span>
          </div>
          <Link to="/enquire" className="inline-flex items-center gap-3 bg-emerald-300 text-teal-950 px-8 py-4 rounded-md hover:bg-emerald-200 transition font-semibold text-lg">
            Start your enquiry
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
