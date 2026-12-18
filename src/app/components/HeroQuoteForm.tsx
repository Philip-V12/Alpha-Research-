import { useRef, useState } from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { trackEvent } from './analytics-client';

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/alphaacademicresearch@gmail.com';
const WHATSAPP_URL = 'https://wa.me/917306541212';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const field =
  'w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-[0.95rem] text-ink placeholder-slate-400 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 transition';

/** Homepage quote form, set inside the thesis title-page frame. */
export function HeroQuoteForm() {
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        body: new FormData(formRef.current!),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(String(res.status));
      trackEvent('generate_lead', { form: 'home_hero_quote' });
      setStatus('success');
      formRef.current?.reset();
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="text-center py-10" role="status">
        <CheckCircle2 className="w-10 h-10 text-teal-600 mx-auto mb-3" />
        <p className="font-serif text-2xl text-teal-950 mb-2">Request received</p>
        <p className="text-slate-600">A subject expert will contact you on WhatsApp or email within 2 hours.</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-3" aria-label="Request a free quote">
      <input type="hidden" name="_subject" value="Quote request from homepage" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <label className="block">
        <span className="sr-only">Your name</span>
        <input required name="Name" type="text" autoComplete="name" placeholder="Your name" className={field} />
      </label>
      <div className="grid sm:grid-cols-2 gap-3">
        <label className="block">
          <span className="sr-only">WhatsApp or phone number</span>
          <input required name="WhatsApp" type="tel" autoComplete="tel" placeholder="WhatsApp / phone" className={field} />
        </label>
        <label className="block">
          <span className="sr-only">Email address</span>
          <input required name="Email" type="email" autoComplete="email" placeholder="Email" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="sr-only">What do you need help with?</span>
        <select name="ServiceArea" defaultValue="" className={`${field} text-slate-600`}>
          <option value="" disabled>What do you need help with?</option>
          <option>Thesis or dissertation</option>
          <option>PhD synopsis or proposal</option>
          <option>Statistical analysis (SPSS, R, AMOS, MATLAB)</option>
          <option>Research paper or manuscript</option>
          <option>Journal publication (Scopus, SCI, IEEE)</option>
          <option>Editing and formatting</option>
          <option>Not sure yet</option>
        </select>
      </label>

      {status === 'error' && (
        <p className="text-sm text-red-700" role="alert">
          Your request didn't send. Check your connection and try again, or message us on{' '}
          <a href={WHATSAPP_URL} className="underline font-semibold">WhatsApp</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full bg-teal-900 hover:bg-teal-950 text-white font-semibold py-3 rounded-md transition flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {status === 'submitting' ? (<><Loader2 size={16} className="animate-spin" /> Sending</>) : 'Get my free quote'}
      </button>
      <p className="text-xs text-slate-500 text-center">Confidential. We reply within 2 hours, 7 days a week.</p>
    </form>
  );
}
