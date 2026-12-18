import { Mail, Phone } from 'lucide-react';
import { Link } from 'react-router';
import { Seo } from '../components/Seo';

export function Contact() {
  return (
    <div className="min-h-screen">
      <Seo
        title="Contact Alpha Research | Thesis & Research Support India | +91 730 654 1212"
        description="Contact Alpha Research for thesis writing, PhD synopsis, statistical analysis, research paper writing, and journal publication support. Email info@alpharesearch.study or WhatsApp +91 730 654 1212. 24/7 support across India, UAE, UK, USA."
        keywords={[
          'contact Alpha Research India',
          'thesis writing help contact',
          'PhD research consultancy contact',
          'academic research support contact',
          'research paper writing enquiry',
          'journal publication help contact',
          'WhatsApp thesis help India',
          'academic consultancy phone India',
        ]}
      />
      <section className="bg-teal-900 text-white border-b-4 border-emerald-500 py-12 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">Contact Us</h1>
          <p className="text-lg md:text-2xl">Get in touch with our expert research consultants</p>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br bg-teal-50 p-8 rounded-2xl border-2 border-teal-200">
              <Mail className="w-12 h-12 text-teal-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">Email Us</h3>
              <p className="text-gray-700 break-words">
                <a href="mailto:info@alpharesearch.study" className="hover:text-teal-600 transition">info@alpharesearch.study</a>
              </p>
              <p className="text-gray-500 text-sm break-words mt-1">
                <a href="mailto:alphaacademicresearch@gmail.com" className="hover:text-teal-600 transition">alphaacademicresearch@gmail.com</a>
              </p>
            </div>
            <div className="bg-gradient-to-br bg-teal-50 p-8 rounded-2xl border-2 border-teal-200">
              <Phone className="w-12 h-12 text-teal-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">Call Us</h3>
              <p className="text-gray-700">
                <a href="tel:+917306541212" className="hover:text-teal-600 transition">+91 730 654 1212</a>
              </p>
              <p className="text-gray-700">Available 24/7</p>
            </div>
          </div>

          {/* Point visitors to the dedicated enquiry form */}
          <div className="bg-teal-50 border-2 border-teal-200 rounded-3xl p-6 md:p-10 text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">Have a specific requirement?</h2>
            <p className="text-gray-600 mb-6">
              Send us your enquiry and attach your files — it comes straight to our team.
            </p>
            <Link
              to="/enquire"
              className="inline-flex items-center justify-center bg-teal-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-teal-700 hover:shadow-xl transition"
            >
              Enquire Now
            </Link>
          </div>

          <div className="bg-gradient-to-br from-emerald-600 to-teal-600 text-white p-6 md:p-12 rounded-3xl text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Elevate Your Research?</h2>
            <p className="text-base md:text-xl mb-6">Let's discuss how we can support your academic journey</p>
            <p className="text-sm md:text-lg">Zero Plagiarism • Zero AI Detection • 100% Original Content</p>
          </div>
        </div>
      </section>
    </div>
  );
}
