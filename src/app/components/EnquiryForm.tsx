import { useRef, useState } from 'react';
import { Upload, X, FileText, Loader2, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { COUNTRIES, DEFAULT_COUNTRY, validatePhone, type Country } from './countries';
import { trackEvent } from './analytics-client';

// FormSubmit delivers the submission straight to this inbox as an email.
// The first time a submission is sent, FormSubmit emails this address a
// one-time "Activate Form" link — click it once and every later enquiry
// arrives automatically, formatted as a clean table.
const RECIPIENT_EMAIL = 'alphaacademicresearch@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/${RECIPIENT_EMAIL}`;

const MAX_FILES = 8;
const MAX_TOTAL_MB = 25; // FormSubmit attachment ceiling

const SERVICE_OPTIONS = [
  'Thesis / Dissertation Writing',
  'Statistical Analysis (SPSS / R / MATLAB)',
  'Manuscript / Research Paper Writing',
  'Journal Publication (Scopus / SCI / IEEE)',
  'Editing, Proofreading & Formatting',
  'Research Methodology / Topic & Gap',
  'Other / Not sure yet',
];

type Status = 'idle' | 'submitting' | 'success' | 'error';

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function EnquiryForm() {
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [country, setCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const totalBytes = files.reduce((sum, f) => sum + f.size, 0);

  const addFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    const merged = [...files];
    for (const f of Array.from(incoming)) {
      if (merged.length >= MAX_FILES) break;
      // De-dupe by name + size
      if (!merged.some((m) => m.name === f.name && m.size === f.size)) merged.push(f);
    }
    setFiles(merged.slice(0, MAX_FILES));
    setErrorMsg('');
  };

  const removeFile = (idx: number) => setFiles(files.filter((_, i) => i !== idx));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    // Validate phone against the selected country's number format.
    const phoneCheck = validatePhone(country, phone);
    if (!phoneCheck.ok) {
      setPhoneError(phoneCheck.message || 'Please enter a valid phone number.');
      return;
    }
    setPhoneError('');

    if (totalBytes > MAX_TOTAL_MB * 1024 * 1024) {
      setErrorMsg(`Attachments exceed ${MAX_TOTAL_MB} MB. Please remove a file or send large files via email.`);
      return;
    }

    setStatus('submitting');
    try {
      const form = formRef.current!;
      const data = new FormData(form);
      // Send the full international number (dial code + national number).
      data.set('Phone', `${country.dial} ${phone.trim()}`);
      // Attach every selected file under the same field so FormSubmit
      // forwards all of them as email attachments.
      data.delete('attachment');
      for (const f of files) data.append('attachment', f, f.name);

      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (!res.ok) throw new Error(`Submission failed (${res.status})`);
      trackEvent('generate_lead', {
        form: 'enquiry_full',
        service: (data.get('Service') as string) || 'unspecified',
        has_attachments: files.length > 0,
      });
      setStatus('success');
      form.reset();
      setFiles([]);
      setPhone('');
      setCountry(DEFAULT_COUNTRY);
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err instanceof Error
          ? `${err.message}. You can also email us directly at ${RECIPIENT_EMAIL}.`
          : 'Something went wrong.',
      );
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-white rounded-3xl border-2 border-teal-200 p-8 md:p-12 text-center">
        <CheckCircle2 className="w-16 h-16 text-teal-600 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Enquiry sent</h3>
        <p className="text-gray-600 mb-6">
          Thank you — your enquiry and files have been sent to our team. We typically reply within a
          few hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="inline-flex items-center gap-2 bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-teal-700 transition"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-teal-500 focus:outline-none transition';

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      encType="multipart/form-data"
      className="bg-white rounded-3xl border-2 border-teal-200 p-6 md:p-10 shadow-sm"
    >
      {/* FormSubmit configuration (hidden) */}
      <input type="hidden" name="_subject" value="New enquiry from alpharesearch.study" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      {/* Honeypot for bots */}
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

      <h3 className="text-2xl font-bold text-slate-900 mb-1">Send us an enquiry</h3>
      <p className="text-gray-600 mb-6 text-sm">
        Share your requirement and attach your files — it comes straight to our inbox.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Full name *</label>
          <input required name="Name" type="text" placeholder="Your name" className={inputBase} />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Email *</label>
          <input required name="Email" type="email" placeholder="you@example.com" className={inputBase} />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Country code *</label>
          <select
            aria-label="Country code"
            value={country.iso + country.dial}
            onChange={(e) => {
              const next = COUNTRIES.find((c) => c.iso + c.dial === e.target.value);
              if (next) setCountry(next);
              setPhoneError('');
            }}
            className={inputBase}
          >
            {COUNTRIES.map((c) => (
              <option key={c.iso + c.dial} value={c.iso + c.dial}>
                {c.dial} {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Phone / WhatsApp *</label>
          <input
            required
            name="Phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (phoneError) setPhoneError('');
            }}
            placeholder={country.example}
            aria-invalid={Boolean(phoneError)}
            className={`${inputBase} ${phoneError ? 'border-red-400 focus:border-red-500' : ''}`}
          />
          {phoneError && (
            <p className="mt-1 text-xs text-red-600">{phoneError}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Service needed</label>
          <select name="Service" className={inputBase} defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Your requirement *
        </label>
        <textarea
          required
          name="Message"
          rows={5}
          placeholder="Describe your topic, subject area, deadline, word count, or any specific requirements..."
          className={inputBase}
        />
      </div>

      {/* File upload */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Attach files <span className="font-normal text-gray-400">(optional — up to {MAX_FILES} files, {MAX_TOTAL_MB} MB total)</span>
        </label>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="w-full flex flex-col items-center justify-center gap-2 border-2 border-dashed border-teal-300 rounded-xl py-8 text-center hover:border-teal-500 hover:bg-teal-50/50 transition"
        >
          <Upload className="w-8 h-8 text-teal-500" />
          <span className="text-sm font-semibold text-teal-700">Click to upload files</span>
          <span className="text-xs text-gray-400">PDF, DOCX, XLSX, images, ZIP…</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          name="attachment"
          multiple
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />

        {files.length > 0 && (
          <ul className="mt-3 space-y-2">
            {files.map((f, i) => (
              <li
                key={`${f.name}-${i}`}
                className="flex items-center justify-between gap-3 bg-gray-50 rounded-lg px-3 py-2 text-sm"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <FileText className="w-4 h-4 text-teal-600 shrink-0" />
                  <span className="truncate text-gray-700">{f.name}</span>
                  <span className="text-gray-400 shrink-0">{formatBytes(f.size)}</span>
                </span>
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  aria-label={`Remove ${f.name}`}
                  className="text-gray-400 hover:text-red-500 transition shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </li>
            ))}
            <li className="text-xs text-gray-400 text-right">
              Total: {formatBytes(totalBytes)} / {MAX_TOTAL_MB} MB
            </li>
          </ul>
        )}
      </div>

      {errorMsg && (
        <div className="mb-4 flex items-start gap-2 text-sm text-red-600 bg-red-50 rounded-lg p-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full inline-flex items-center justify-center gap-2 bg-teal-600 text-white px-6 py-4 rounded-xl font-semibold text-lg hover:bg-teal-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send className="w-5 h-5" /> Send enquiry
          </>
        )}
      </button>
      <p className="text-xs text-gray-400 text-center mt-3">
        Your details are sent securely to our team and never shared.
      </p>
    </form>
  );
}
