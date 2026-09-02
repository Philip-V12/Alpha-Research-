import { useRef, useState } from 'react';
import { ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { trackEvent } from './analytics-client';

const RECIPIENT_EMAIL = 'alphaacademicresearch@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/${RECIPIENT_EMAIL}`;

type Status = 'idle' | 'submitting' | 'success';

interface ServiceMiniFormProps {
  serviceName?: string;
}

export function ServiceMiniForm({ serviceName }: ServiceMiniFormProps) {
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const data = new FormData(formRef.current!);
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error();
      trackEvent('generate_lead', { form: 'service_mini_quote', service: serviceName ?? 'service_page' });
      setStatus('success');
      formRef.current?.reset();
    } catch {
      setStatus('idle');
    }
  };

  if (status === 'success') {
    return (
      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-teal-50 border-2 border-teal-200 rounded-2xl p-8 text-center">
            <CheckCircle2 className="w-12 h-12 text-teal-600 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Quote request sent!</h3>
            <p className="text-gray-600 text-sm">Our team will get back to you within a few hours.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-2xl p-6 md:p-8">
          <h2 className="text-white font-bold text-xl mb-1">Get a Free Quote</h2>
          <p className="text-slate-400 text-sm mb-6">
            Our expert will reach out within 2 hours.
          </p>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-3">
            <input type="hidden" name="_subject" value={`Quick quote request — ${serviceName ?? 'service page'}`} />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            {serviceName && <input type="hidden" name="Service" value={serviceName} />}
            <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                name="Name"
                type="text"
                placeholder="Your Name"
                className="bg-white/10 border border-white/20 text-white placeholder-slate-400 rounded-xl px-4 py-3 text-sm outline-none focus:border-teal-400 transition"
              />
              <input
                required
                name="WhatsApp"
                type="tel"
                placeholder="WhatsApp / Phone"
                className="bg-white/10 border border-white/20 text-white placeholder-slate-400 rounded-xl px-4 py-3 text-sm outline-none focus:border-teal-400 transition"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                name="Email"
                type="email"
                placeholder="Email Address"
                className="bg-white/10 border border-white/20 text-white placeholder-slate-400 rounded-xl px-4 py-3 text-sm outline-none focus:border-teal-400 transition"
              />
              <select
                name="ServiceArea"
                className="bg-white/10 border border-white/20 text-slate-400 rounded-xl px-4 py-3 text-sm outline-none focus:border-teal-400 transition"
              >
                <option value="">Select Service</option>
                <option>Thesis / Dissertation Writing</option>
                <option>Statistical Analysis</option>
                <option>Manuscript / Research Paper</option>
                <option>Journal Publication</option>
                <option>Editing &amp; Formatting</option>
                <option>Research Methodology</option>
                <option>Other / Not sure yet</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full bg-teal-500 hover:bg-teal-400 text-white font-semibold py-3 rounded-xl text-sm transition flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {status === 'submitting' ? (
                <><Loader2 size={16} className="animate-spin" /> Sending…</>
              ) : (
                <>Get Free Quote <ArrowRight size={16} /></>
              )}
            </button>
          </form>
          <p className="text-xs text-slate-500 text-center mt-3">
            100% confidential · No spam · Expert team
          </p>
        </div>
      </div>
    </section>
  );
}
