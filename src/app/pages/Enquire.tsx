import { Mail, Clock, ShieldCheck } from 'lucide-react';
import { Seo } from '../components/Seo';
import { EnquiryForm } from '../components/EnquiryForm';

export function Enquire() {
  return (
    <div className="min-h-screen">
      <Seo
        title="Get a Free Research Quote | Thesis & Journal Publication Help | Alpha Research"
        description="Send your research enquiry to Alpha Research. Get a free quote for thesis writing, statistical analysis, research paper writing, or Scopus/SCI journal publication. Zero plagiarism, iThenticate certified. Reply within 2 hours."
        keywords={['enquire now', 'research enquiry', 'thesis help enquiry', 'academic consultancy contact form', 'upload thesis for review']}
      />

      <section className="bg-teal-900 text-white border-b-4 border-emerald-500 py-12 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">Enquire Now</h1>
          <p className="text-lg md:text-2xl">
            Tell us about your project and attach your files — our consultants will get back to you quickly.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            <div className="flex items-center gap-3 bg-teal-50 rounded-2xl p-4 border border-teal-100">
              <Clock className="w-8 h-8 text-teal-600 shrink-0" />
              <div className="text-sm">
                <div className="font-bold text-slate-900">Fast reply</div>
                <div className="text-gray-600">Usually within a few hours</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-teal-50 rounded-2xl p-4 border border-teal-100">
              <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" />
              <div className="text-sm">
                <div className="font-bold text-slate-900">Confidential</div>
                <div className="text-gray-600">Your files stay private</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-teal-50 rounded-2xl p-4 border border-teal-100">
              <Mail className="w-8 h-8 text-teal-600 shrink-0" />
              <div className="text-sm">
                <div className="font-bold text-slate-900">Direct to our team</div>
                <div className="text-gray-600">Straight to our inbox</div>
              </div>
            </div>
          </div>

          <EnquiryForm />

          <p className="text-center text-gray-500 text-sm mt-8">
            Prefer to talk first? Visit our{' '}
            <a href="/contact" className="text-teal-600 font-semibold hover:text-teal-700">
              Contact page
            </a>{' '}
            for phone and email details.
          </p>
        </div>
      </section>
    </div>
  );
}
