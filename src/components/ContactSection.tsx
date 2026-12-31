import { useEffect, useState } from 'react';
import {
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react';
import {
  PHONE_DISPLAY,
  PHONE_NUMBER_RAW,
  TEL_HREF,
  DEFAULT_WHATSAPP_HREF,
  OFFICE_LOCATION,
  DEMO_PROPERTIES,
  buildWhatsAppLink,
  type PropertyListing,
} from '../data/propertiesData';
import { PropertyMap } from './PropertyMap';

interface ContactSectionProps {
  prefillProperty?: string;
  prefillTransaction?: 'Buy' | 'Rent';
  onSelectProperty: (property: PropertyListing) => void;
}

export function ContactSection({
  prefillProperty,
  prefillTransaction,
  onSelectProperty,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interestedProperty, setInterestedProperty] = useState('');
  const [dealType, setDealType] = useState<'Buy' | 'Rent'>('Buy');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    if (prefillProperty) setInterestedProperty(prefillProperty);
    if (prefillTransaction) setDealType(prefillTransaction);
  }, [prefillProperty, prefillTransaction]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!message.trim()) {
      setError('Please include a brief message about your requirement.');
      return;
    }

    setError(null);
    const composed = [
      `Hello Aurelia Estates,`,
      `I would like to make a property enquiry:`,
      `• Name: ${cleanName}`,
      `• Phone: ${phone.trim()}`,
      `• Purpose: ${dealType}`,
      `• Interested Property: ${interestedProperty.trim() || 'General Enquiry'}`,
      `• Message: ${message.trim()}`,
    ].join('\n');

    const waUrl = buildWhatsAppLink(composed);
    setLastWhatsAppUrl(waUrl);

    // Open WhatsApp conversation directly in a new tab without popup blockers inside click handler
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-12"
    >
      {/* Top Split: Direct Contact Info + Enquiry Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between bg-[#0B1F3A] text-white rounded-2xl p-7 sm:p-9">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#D1AA62] mb-2">
              Direct Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight mb-4">
              Call or Message Our Advisory Desk
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8">
              Reach out directly to discuss requirements, compare localities, or
              schedule a viewing. No account or registration required.
            </p>

            <div className="space-y-5 pb-8 border-b border-white/15">
              <div>
                <p className="text-xs text-white/60 mb-1">Phone Number</p>
                <a
                  href={TEL_HREF}
                  className="text-2xl font-semibold text-white hover:text-[#D1AA62] transition-colors tabular-nums"
                >
                  {PHONE_NUMBER_RAW}
                </a>
                <p className="text-xs text-white/60 mt-0.5 tabular-nums">
                  {PHONE_DISPLAY}
                </p>
              </div>

              <div>
                <p className="text-xs text-white/60 mb-1">WhatsApp Number</p>
                <a
                  href={DEFAULT_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl font-semibold text-[#D1AA62] hover:underline tabular-nums"
                >
                  {PHONE_NUMBER_RAW}
                </a>
              </div>

              <div className="flex items-start gap-2.5 text-sm text-white/80 pt-1">
                <Clock className="w-4 h-4 text-[#D1AA62] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{OFFICE_LOCATION.hours} (Placeholder hours)</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-8">
            <a
              href={TEL_HREF}
              className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-md bg-[#B88E44] text-[#071529] text-sm font-semibold hover:bg-[#D1AA62] transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>CALL NOW</span>
            </a>
            <a
              href={DEFAULT_WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-md bg-[#25D366] text-[#071529] text-sm font-semibold hover:brightness-105 transition"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WHATSAPP</span>
            </a>
          </div>
        </div>

        {/* Customer Enquiry Form */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#9A7432] mb-2">
              Quick Enquiry · No Login Required
            </p>
            <h3 className="font-display text-3xl font-semibold text-[#0B1F3A] mb-2">
              Send an Enquiry via WhatsApp
            </h3>
            <p className="text-sm text-slate-600 mb-6">
              Fill in your details below. Submitting opens WhatsApp with your
              message pre-filled — nothing is saved to a database.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enq-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-11 px-4 rounded-md border border-slate-300 bg-[#FAFBFD] text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:border-[#B88E44] focus:ring-2 focus:ring-[#B88E44]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="enq-phone"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full h-11 px-4 rounded-md border border-slate-300 bg-[#FAFBFD] text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:border-[#B88E44] focus:ring-2 focus:ring-[#B88E44]/20 tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enq-property"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Interested Property
                  </label>
                  <select
                    id="enq-property"
                    value={interestedProperty}
                    onChange={(e) => setInterestedProperty(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-md border border-slate-300 bg-[#FAFBFD] text-sm text-[#0B1F3A] focus:outline-none focus:border-[#B88E44] focus:ring-2 focus:ring-[#B88E44]/20"
                  >
                    <option value="">General Enquiry / Any Listing</option>
                    {DEMO_PROPERTIES.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title} ({p.priceDisplay})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Buy or Rent
                  </label>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-md h-11">
                    {(['Buy', 'Rent'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDealType(opt)}
                        className={`rounded text-sm font-semibold transition-colors cursor-pointer ${
                          dealType === opt
                            ? 'bg-[#0B1F3A] text-white'
                            : 'text-slate-600 hover:text-[#0B1F3A]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="enq-message"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="enq-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred locality, budget range, timeline, or questions…"
                  className="w-full px-4 py-3 rounded-md border border-slate-300 bg-[#FAFBFD] text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:border-[#B88E44] focus:ring-2 focus:ring-[#B88E44]/20"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              {lastWhatsAppUrl && (
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-md px-4 py-3">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
                  <div>
                    <p className="font-medium">
                      Your enquiry is ready in WhatsApp (not stored in any database).
                    </p>
                    <a
                      href={lastWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold text-emerald-950 mt-1 inline-block"
                    >
                      Click here if WhatsApp did not open automatically
                    </a>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132D52] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Submit Enquiry on WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Interactive Google Map */}
      <PropertyMap onSelectProperty={onSelectProperty} />
    </section>
  );
}
