import { useEffect, useRef, useState } from 'react';
import { X, BookOpen, Loader2, CheckCircle2 } from 'lucide-react';
import { trackEvent } from './analytics-client';

const RECIPIENT_EMAIL = 'alphaacademicresearch@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/${RECIPIENT_EMAIL}`;

type Status = 'idle' | 'submitting' | 'success';

export function ExitIntentPopup() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (dismissed) return;

    // Only trigger on desktop where mouseleave is meaningful
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !dismissed) {
        setVisible(true);
      }
    };

    // Wait 5s before arming so it doesn't fire on quick pass-throughs
    const arm = setTimeout(() => {
      document.addEventListener('mouseleave', handleMouseLeave);
    }, 5000);

    return () => {
      clearTimeout(arm);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [dismissed]);

  const dismiss = () => {
    setVisible(false);
    setDismissed(true);
  };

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
      trackEvent('generate_lead', { form: 'exit_intent_popup' });
      setStatus('success');
    } catch {
      // On error just dismiss so user isn't blocked
      dismiss();
    }
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Free consultation offer"
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
        <button
          onClick={dismiss}
          aria-label="Close"
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition"
        >
          <X size={20} />
        </button>

        {status === 'success' ? (
          <div className="text-center py-4">
            <CheckCircle2 className="w-14 h-14 text-teal-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-slate-900 mb-2">We'll be in touch!</h3>
            <p className="text-gray-600 text-sm mb-6">Our team will reach out within a few hours.</p>
            <button
              onClick={dismiss}
              className="bg-teal-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-teal-700 transition"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="text-teal-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Wait — before you go!</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Get a <strong>free 15-min research consultation</strong> from our expert team.
                No commitment, no spam.
              </p>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-3">
              <input type="hidden" name="_subject" value="Free consultation request (exit popup)" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

              <input
                required
                name="Name"
                type="text"
                placeholder="Your Name"
                className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-teal-500 outline-none transition"
              />
              <input
                required
                name="WhatsApp"
                type="tel"
                placeholder="WhatsApp / Phone Number"
                className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-teal-500 outline-none transition"
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-teal-600 text-white rounded-xl py-3 font-semibold text-sm hover:bg-teal-700 transition disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {status === 'submitting' ? (
                  <><Loader2 size={16} className="animate-spin" /> Sending…</>
                ) : (
                  'Claim Free Consultation'
                )}
              </button>
            </form>

            <p className="text-xs text-gray-400 text-center mt-4">
              100% confidential · Zero spam · Expert team
            </p>
          </>
        )}
      </div>
    </div>
  );
}
