import { useEffect, useRef, useState } from 'react';
import { X, Loader2, CheckCircle2, ArrowRight } from 'lucide-react';
import { COUNTRIES, DEFAULT_COUNTRY, validatePhone, type Country } from './countries';
import { trackEvent } from './analytics-client';

const RECIPIENT_EMAIL = 'alphaacademicresearch@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/${RECIPIENT_EMAIL}`;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = 'idle' | 'submitting' | 'success';

interface QuoteModalProps {
  /** Service the visitor is requesting a quote for (prefilled + shown as a chip). */
  serviceName: string;
  /** Displayed starting price, e.g. "AED 350" (optional, for context). */
  priceLabel?: string;
  open: boolean;
  onClose: () => void;
}

interface Errors {
  name?: string;
  email?: string;
  phone?: string;
}

export function QuoteModal({ serviceName, priceLabel, open, onClose }: QuoteModalProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  // Close on Escape and lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  // Reset the form each time it is (re)opened for a service.
  useEffect(() => {
    if (open) {
      setStatus('idle');
      setName('');
      setEmail('');
      setPhone('');
      setCountry(DEFAULT_COUNTRY);
      setErrors({});
      setSubmitError('');
    }
  }, [open, serviceName]);

  if (!open) return null;

  const validate = (): boolean => {
    const next: Errors = {};

    // Name — required, ≥2 chars, must contain letters (reject numbers-only / junk).
    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      next.name = 'Please enter your full name.';
    } else if (!/[A-Za-zÀ-ɏ]/.test(trimmedName)) {
      next.name = 'Please enter a valid name.';
    }

    // Email — required, valid format.
    if (!EMAIL_RE.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }

    // WhatsApp — must be a real number for the selected country (blocks text input).
    if (/[A-Za-z]/.test(phone)) {
      next.phone = 'WhatsApp number should contain digits only, not letters.';
    } else {
      const check = validatePhone(country, phone);
      if (!check.ok) next.phone = check.message || 'Please enter a valid number.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setStatus('submitting');
    try {
      const data = new FormData();
      data.set('_subject', `Quick quote request — ${serviceName}`);
      data.set('_template', 'table');
      data.set('_captcha', 'false');
      data.set('Service', serviceName);
      if (priceLabel) data.set('Starting price', priceLabel);
      data.set('Name', name.trim());
      data.set('Email', email.trim());
      data.set('WhatsApp', `${country.dial} ${phone.trim()}`);

      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error();
      trackEvent('generate_lead', { form: 'pricing_quote_modal', service: serviceName });
      setStatus('success');
    } catch {
      setStatus('idle');
      setSubmitError(
        `Something went wrong. Please try again or email us at ${RECIPIENT_EMAIL}.`,
      );
    }
  };

  const field =
    'w-full bg-white/10 border border-white/20 text-white placeholder-slate-400 rounded-xl px-4 py-3 text-sm outline-none focus:border-teal-400 transition';
  const fieldErr = 'border-red-400 focus:border-red-400';

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Get a quote for ${serviceName}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6 md:p-8 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
        >
          <X size={20} />
        </button>

        {status === 'success' ? (
          <div className="text-center py-6">
            <CheckCircle2 className="w-14 h-14 text-teal-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">Quote request sent!</h3>
            <p className="text-slate-400 text-sm mb-6">
              Our expert will reach out about <strong className="text-slate-200">{serviceName}</strong>{' '}
              within a few hours.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="bg-teal-500 hover:bg-teal-400 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-white font-bold text-xl mb-1">Get a Free Quote</h2>
            <p className="text-slate-400 text-sm mb-4">Our expert will reach out within 2 hours.</p>

            {/* Service chip */}
            <div className="inline-flex items-center gap-2 bg-teal-500/15 border border-teal-500/30 text-teal-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
              {serviceName}
              {priceLabel && <span className="text-teal-400/70">· from {priceLabel}</span>}
            </div>

            <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-3">
              <div>
                <input
                  name="Name"
                  type="text"
                  placeholder="Your Name *"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  className={`${field} ${errors.name ? fieldErr : ''}`}
                />
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
              </div>

              <div>
                <input
                  name="Email"
                  type="email"
                  inputMode="email"
                  placeholder="Email Address *"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  className={`${field} ${errors.email ? fieldErr : ''}`}
                />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
              </div>

              <div>
                <div className="grid grid-cols-[7.5rem_1fr] gap-2">
                  <select
                    aria-label="Country code"
                    value={country.iso + country.dial}
                    onChange={(e) => {
                      const next = COUNTRIES.find((c) => c.iso + c.dial === e.target.value);
                      if (next) setCountry(next);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    className={`${field} px-2`}
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.iso + c.dial} value={c.iso + c.dial} className="text-slate-900">
                        {c.dial} {c.iso}
                      </option>
                    ))}
                  </select>
                  <input
                    name="WhatsApp"
                    type="tel"
                    inputMode="tel"
                    placeholder={`WhatsApp — ${country.example}`}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    className={`${field} ${errors.phone ? fieldErr : ''}`}
                  />
                </div>
                {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
              </div>

              {submitError && <p className="text-xs text-red-400">{submitError}</p>}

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
          </>
        )}
      </div>
    </div>
  );
}
