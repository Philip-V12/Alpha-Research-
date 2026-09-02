import { Link } from 'react-router';
import { GraduationCap, Shield, TrendingUp, Cpu, Microscope, Box, ArrowRight, CheckCircle, XCircle, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { RunningBanner } from '../components/RunningBanner';
import { Seo } from '../components/Seo';
import { FAQ } from '../components/FAQ';

export function Home() {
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

      {/* Running marquee banner */}
      <RunningBanner />

      {/* Hero Section - Simplified */}
      <section className="bg-teal-50 py-16 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2.5 md:px-6 md:py-3 rounded-full text-xs md:text-sm font-semibold mb-6 md:mb-8 shadow-lg border-2 border-teal-200">
              <span className="text-teal-700">✨ Zero Plagiarism • Zero AI Detection • 100% Human-Written Content</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-8xl font-extrabold text-gray-900 mb-6 md:mb-8 leading-tight">
              {['Your Research.', 'Our Expertise.', 'Global Impact.'].map((line, i) => {
                const dir = i % 2 === 0 ? -80 : 80;
                return (
                  <motion.span
                    key={i}
                    className={i === 2 ? 'block text-teal-600' : 'block'}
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
            </h1>

            <p className="text-lg sm:text-xl md:text-3xl text-gray-700 mb-8 md:mb-12 leading-relaxed">
              Complete academic research, content development, statistical analysis, and end-to-end journal publishing support by <strong>IIM & IIT alumni</strong>.
            </p>

            <Link to="/services" className="inline-flex items-center gap-3 bg-teal-600 text-white px-8 md:px-12 py-4 md:py-5 rounded-xl hover:bg-teal-700 hover:shadow-2xl transition font-bold text-lg md:text-xl group">
              Explore Our Services
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition" />
            </Link>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 mt-12 md:mt-20">
              {[
                { number: '18+', label: 'Services Offered' },
                { number: '100%', label: 'Confidential Work' },
                { number: '10+', label: 'Years Combined Experience' },
                { number: '100%', label: 'Original Content' },
                { number: '24/7', label: 'Expert Support' }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-lg border-2 border-teal-200">
                  <div className="text-4xl font-bold text-teal-600 mb-2">{stat.number}</div>
                  <div className="text-gray-700 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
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
              <div key={index} className={`${item.bg} p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-200 hover:border-teal-400 hover:scale-105`}>
                <div className={`${item.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg`}>
                  <item.icon className="w-8 h-8 text-white" />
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
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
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
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-xl border-2 border-teal-200 hover:border-teal-500 hover:shadow-2xl transition">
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
            <Link to="/services" className="inline-flex items-center gap-3 bg-teal-600 text-white px-10 py-4 rounded-xl hover:bg-teal-700 hover:shadow-2xl transition font-bold text-lg group">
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
          <div className="overflow-x-auto rounded-2xl border-2 border-teal-200 bg-white shadow-xl">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-teal-100">
                  <th className="text-left py-4 px-5 text-slate-600 font-semibold w-2/5">Feature</th>
                  <th className="py-4 px-5 text-center bg-teal-600 text-white font-bold">Alpha Research</th>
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
                tag: 'Thesis Writing',
                title: 'How to Write a PhD Synopsis in 7 Steps',
                excerpt: 'A clear, step-by-step guide to structuring your PhD synopsis — from research objectives to methodology and expected outcomes.',
                readTime: '5 min read',
                slug: 'how-to-write-phd-synopsis',
              },
              {
                tag: 'Journal Publication',
                title: 'Top Scopus Journals for Engineering Research (2025)',
                excerpt: 'A curated list of high-impact Scopus-indexed journals open for submission, with acceptance rates and turnaround times.',
                readTime: '7 min read',
                slug: 'top-scopus-journals-engineering',
              },
              {
                tag: 'Statistics',
                title: 'SPSS vs. AMOS: Which Tool for Your Research?',
                excerpt: 'When to use SPSS for descriptive statistics and when AMOS is the right choice for structural equation modelling.',
                readTime: '4 min read',
                slug: 'spss-vs-amos-research',
              },
            ].map((post, i) => (
              <Link
                key={i}
                to={`/blog/${post.slug}`}
                className="border-2 border-slate-100 rounded-2xl overflow-hidden hover:border-teal-300 hover:shadow-lg transition group"
              >
                <div className="bg-teal-600 h-2" />
                <div className="p-5">
                  <span className="inline-block bg-teal-50 text-teal-700 text-xs font-bold px-3 py-1 rounded-full mb-3">{post.tag}</span>
                  <h3 className="font-bold text-slate-900 mb-2 text-sm leading-snug group-hover:text-teal-700 transition">{post.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed mb-4">{post.excerpt}</p>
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
      <section className="py-16 md:py-24 bg-teal-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Elevate Your Research?</h2>
          <p className="text-lg md:text-2xl mb-6 leading-relaxed">
            Let's discuss how we can support your academic journey and help you achieve your research goals with world-class quality.
          </p>
          <div className="flex items-center justify-center gap-3 mb-10">
            <Shield className="w-6 h-6 flex-shrink-0" />
            <span className="text-base md:text-xl font-semibold">Zero Plagiarism • Zero AI Detection • 100% Original Content</span>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-3 bg-white text-teal-600 px-10 py-4 rounded-xl hover:shadow-2xl transition font-bold text-lg">
            Contact Us Today
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
