import { FormEvent, useState } from 'react';
import { Send, CheckCircle2, MessageCircle, Phone, Copy, Check, RotateCcw } from 'lucide-react';
import { COMPANY_INFO, FORM_SERVICE_OPTIONS, ServiceCategory } from '../data/ratecData';

interface QuoteFormSectionProps {
  selectedService: ServiceCategory;
  onServiceChange: (service: ServiceCategory) => void;
  messageText: string;
  onMessageChange: (text: string) => void;
  isUrgent: boolean;
  onUrgentChange: (urgent: boolean) => void;
}

export function QuoteFormSection({
  selectedService,
  onServiceChange,
  messageText,
  onMessageChange,
  isUrgent,
  onUrgentChange,
}: QuoteFormSectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    if (!trimmedName) {
      setErrorMessage('Please enter your name so we know who to ask for.');
      return;
    }

    if (!trimmedPhone || digitsOnly.length < 7) {
      setErrorMessage(
        'Please enter a valid contact phone number (at least 7 digits) so we can call you back.',
      );
      return;
    }

    setErrorMessage(null);

    const payload = [
      isUrgent ? '[URGENT BREAKDOWN]' : '[QUOTE REQUEST]',
      `Name: ${trimmedName}`,
      company.trim() ? `Company/Mine: ${company.trim()}` : null,
      `Phone: ${trimmedPhone}`,
      `Service: ${selectedService}`,
      messageText.trim() ? `Details: ${messageText.trim()}` : null,
    ]
      .filter(Boolean)
      .join(' | ');

    setSubmittedPayload(payload);
  };

  const handleCopyPayload = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedPayload(null);
    setErrorMessage(null);
    setCopied(false);
  };

  const whatsappUrl = submittedPayload
    ? `${COMPANY_INFO.whatsappHref}?text=${encodeURIComponent(submittedPayload)}`
    : COMPANY_INFO.whatsappHref;

  return (
    <section
      id="quote"
      className="bg-white border-t border-surface-border py-12 md:py-16"
    >
      <div className="max-w-3xl mx-auto px-4 md:px-6">
        <div className="bg-surface-low border-2 border-charcoal-900 rounded-md p-6 md:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs font-semibold text-burnt-orange-dark tracking-wide">
              Fast Enquiry
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase text-charcoal-900 tracking-tight">
              Request a Quote
            </h2>
            <p className="font-body text-base text-charcoal-800">
              Need help right now? Call{' '}
              <a
                href={COMPANY_INFO.phoneHref}
                className="font-bold text-burnt-orange-dark underline underline-offset-4 tabular-nums hover:opacity-85"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>{' '}
              or send your details below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            {/* Urgent / Breakdown Accessible Switch */}
            <div
              onClick={() => onUrgentChange(!isUrgent)}
              className={`flex items-center justify-between gap-4 min-h-[60px] p-4 rounded border-2 cursor-pointer transition-colors duration-150 ${
                isUrgent
                  ? 'bg-safety-amber/20 border-burnt-orange'
                  : 'bg-white border-surface-border'
              }`}
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-body text-base font-bold text-charcoal-900">
                  Urgent / breakdown
                </span>
                <span id="urgent-toggle-desc" className="font-body text-sm text-charcoal-700">
                  Flag this request for immediate 24/7 response.
                </span>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={isUrgent}
                aria-label="Urgent breakdown priority"
                aria-describedby="urgent-toggle-desc"
                onClick={(e) => {
                  e.stopPropagation();
                  onUrgentChange(!isUrgent);
                }}
                className={`relative inline-flex items-center shrink-0 w-14 h-8 rounded-full border-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burnt-orange ${
                  isUrgent
                    ? 'bg-burnt-orange border-burnt-orange'
                    : 'bg-surface-low border-charcoal-700'
                }`}
              >
                <span
                  className={`inline-block w-5 h-5 rounded-full transition-transform duration-150 ${
                    isUrgent
                      ? 'bg-white translate-x-7'
                      : 'bg-charcoal-900 translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-sm font-bold text-charcoal-900">
                  Your Name *
                </span>
                <input
                  id="q-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Thabo Mokoena"
                  className="w-full min-h-[48px] px-4 py-2.5 rounded bg-white border border-outline-field text-charcoal-900 font-body text-base placeholder:text-muted-surface-text focus:outline-none focus:border-charcoal-900 focus:ring-2 focus:ring-safety-amber"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-sm font-bold text-charcoal-900">
                  Company / Mine
                </span>
                <input
                  id="q-company"
                  name="company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Steelpoort Plant Contractors"
                  className="w-full min-h-[48px] px-4 py-2.5 rounded bg-white border border-outline-field text-charcoal-900 font-body text-base placeholder:text-muted-surface-text focus:outline-none focus:border-charcoal-900 focus:ring-2 focus:ring-safety-amber"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-sm font-bold text-charcoal-900">
                  Phone Number *
                </span>
                <input
                  id="q-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 082 555 1234"
                  className="w-full min-h-[48px] px-4 py-2.5 rounded bg-white border border-outline-field text-charcoal-900 font-body text-base placeholder:text-muted-surface-text focus:outline-none focus:border-charcoal-900 focus:ring-2 focus:ring-safety-amber tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-sm font-bold text-charcoal-900">
                  Equipment / Service Needed
                </span>
                <select
                  id="q-service"
                  name="service"
                  value={selectedService}
                  onChange={(e) => onServiceChange(e.target.value as ServiceCategory)}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded bg-white border border-outline-field text-charcoal-900 font-body text-base focus:outline-none focus:border-charcoal-900 focus:ring-2 focus:ring-safety-amber"
                >
                  {FORM_SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-sm font-bold text-charcoal-900">
                Message / Machine Details
              </span>
              <textarea
                id="q-message"
                name="message"
                rows={3}
                value={messageText}
                onChange={(e) => onMessageChange(e.target.value)}
                placeholder="Tell us the machine model (MEWP, excavator, etc.), attachment specs, or line boring location..."
                className="w-full px-4 py-2.5 rounded bg-white border border-outline-field text-charcoal-900 font-body text-base placeholder:text-muted-surface-text focus:outline-none focus:border-charcoal-900 focus:ring-2 focus:ring-safety-amber"
              />
            </label>

            {errorMessage && (
              <p
                role="alert"
                className="font-body text-sm font-semibold text-on-error-container bg-error-container px-4 py-3 rounded"
              >
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              className={`w-full inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-full font-body text-base font-bold hover:brightness-95 active:scale-[0.99] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal-900 ${
                isUrgent
                  ? 'bg-burnt-orange text-white'
                  : 'bg-safety-amber text-on-safety-amber'
              }`}
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isUrgent ? 'Send Urgent Breakdown Request' : 'Send Quote Request'}
              </span>
            </button>
          </form>

          {submittedPayload && (
            <div
              role="status"
              aria-live="polite"
              className="p-5 md:p-6 rounded-md bg-whatsapp-container border-2 border-whatsapp flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-on-whatsapp-container shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-lg font-bold uppercase text-on-whatsapp-container">
                      Enquiry ready to send
                    </h3>
                    <p className="font-body text-sm text-on-whatsapp-container">
                      Tap below to send your details straight to WhatsApp or call{' '}
                      <span className="font-bold tabular-nums">{COMPANY_INFO.phoneDisplay}</span>.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-xs font-bold text-on-whatsapp-container hover:underline cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Edit</span>
                </button>
              </div>

              <div className="bg-white/85 rounded px-3.5 py-2.5 font-mono text-xs text-on-whatsapp-container break-words">
                {submittedPayload}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-full bg-whatsapp text-on-whatsapp font-body text-sm font-bold hover:brightness-95 transition-all duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-full bg-safety-amber text-on-safety-amber font-body text-sm font-bold hover:brightness-95 transition-all duration-150 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Call {COMPANY_INFO.phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPayload}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-full bg-white text-on-whatsapp-container border border-whatsapp font-body text-sm font-bold hover:bg-white/90 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copy Details</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
