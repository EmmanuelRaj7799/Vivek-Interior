import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_CONFIG,
  PHONE_LINK,
  PROPOSED_SERVICES,
} from '../config/business';

const PROPERTY_TYPES = [
  'Apartment',
  'Independent House',
  'Villa',
  'Office',
  'Commercial Space',
  'Other',
];

const BUDGET_OPTIONS = [
  'Below ₹2 Lakhs',
  '₹2–5 Lakhs',
  '₹5–10 Lakhs',
  '₹10–20 Lakhs',
  'Above ₹20 Lakhs',
  'Need Assistance',
];

const TIMELINE_OPTIONS = [
  'Within 1 Month',
  '1–3 Months',
  '3–6 Months',
  'Exploring Ideas',
];

interface ConsultationFormProps {
  preselectedService: string | null;
  onClearPreselect: () => void;
}

export function ConsultationForm({
  preselectedService,
  onClearPreselect,
}: ConsultationFormProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('Apartment');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Living Room Interiors',
  ]);
  const [propertySize, setPropertySize] = useState('');
  const [budget, setBudget] = useState('₹5–10 Lakhs');
  const [timeline, setTimeline] = useState('1–3 Months');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setSelectedServices((prev) =>
        prev.includes(preselectedService) ? prev : [...prev, preselectedService]
      );
      setStep(2);
      onClearPreselect();
    }
  }, [preselectedService, onClearPreselect]);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const validateStep1 = () => {
    if (!name.trim()) {
      setError('Please enter your full name.');
      return false;
    }
    const digits = mobile.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return false;
    }
    if (!location.trim()) {
      setError('Please enter your project location or area.');
      return false;
    }
    setError('');
    return true;
  };

  const validateStep2 = () => {
    if (selectedServices.length === 0) {
      setError('Please select at least one interior design service.');
      return false;
    }
    setError('');
    return true;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateStep1() || !validateStep2()) return;

    const lines = [
      'Hello Viveks Interior Designer,',
      '',
      'I would like to discuss an interior design project:',
      `Name: ${name.trim()}`,
      `Mobile: ${mobile.trim()}`,
      `Location: ${location.trim()}`,
      `Property Type: ${propertyType}`,
      `Required Services: ${selectedServices.join(', ')}`,
      propertySize.trim() ? `Approx. Size: ${propertySize.trim()}` : null,
      `Estimated Budget: ${budget}`,
      `Preferred Timeline: ${timeline}`,
      notes.trim() ? `Additional Requirements: ${notes.trim()}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    setPreparedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="consultation"
      className="relative bg-[#141414] py-20 text-[#F5F1E8] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.22em] text-[#C6A477]">
              Project Consultation
            </p>
            <h2
              className="mt-2 font-serif font-medium leading-[1.08] text-[#F5F1E8]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)' }}
            >
              Let&apos;s Discuss Your Space
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#D8CBB8] sm:text-base">
              Share your property type, preferred services, and ideas. Submitting prepares a prefilled WhatsApp message so you can send your enquiry directly to our team.
            </p>

            {/* Step Progress List */}
            <div className="mt-10 space-y-4 border-t border-[#F5F1E8]/12 pt-8">
              {[
                { num: 1, title: 'Your Contact & Location' },
                { num: 2, title: 'Property & Service Interests' },
                { num: 3, title: 'Budget, Timeline & Notes' },
              ].map((s) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => {
                    if (s.num < step) setStep(s.num);
                  }}
                  className={`flex w-full items-center gap-3.5 text-left transition-opacity ${
                    s.num === step ? 'opacity-100' : s.num < step ? 'cursor-pointer opacity-80' : 'opacity-40'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center border text-xs tabular-nums ${
                      s.num < step
                        ? 'border-[#C6A477] bg-[#C6A477] text-[#141414]'
                        : s.num === step
                        ? 'border-[#C6A477] text-[#C6A477]'
                        : 'border-[#F5F1E8]/25 text-[#D8CBB8]'
                    }`}
                  >
                    {s.num < step ? <Check className="h-4 w-4" /> : `0${s.num}`}
                  </span>
                  <span className="text-sm font-medium text-[#F5F1E8]">{s.title}</span>
                </button>
              ))}
            </div>

            <div className="mt-10 border-t border-[#F5F1E8]/12 pt-6 text-xs text-[#D8CBB8]">
              <p className="mb-2 text-[#D8CBB8]/70">Prefer to speak directly?</p>
              <a
                href={PHONE_LINK}
                className="inline-flex items-center gap-2 text-base font-semibold tabular-nums text-[#C6A477] hover:text-[#F5F1E8]"
              >
                <Phone className="h-4 w-4" />
                {BUSINESS_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Multi-Step Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#C6A477]/25 bg-[#1B1917] p-6 sm:p-10"
            >
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <label htmlFor="c-name" className="block text-xs tracking-[0.14em] text-[#C6A477]">
                      Customer Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="mt-2 w-full border border-[#F5F1E8]/18 bg-[#141414] px-4 py-3 text-sm text-[#F5F1E8] placeholder-[#D8CBB8]/40 focus:border-[#C6A477] focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-mobile" className="block text-xs tracking-[0.14em] text-[#C6A477]">
                        Mobile Number *
                      </label>
                      <input
                        id="c-mobile"
                        type="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="+91 9XXXXXXXXX"
                        className="mt-2 w-full border border-[#F5F1E8]/18 bg-[#141414] px-4 py-3 text-sm tabular-nums text-[#F5F1E8] placeholder-[#D8CBB8]/40 focus:border-[#C6A477] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-location" className="block text-xs tracking-[0.14em] text-[#C6A477]">
                        Project Location *
                      </label>
                      <input
                        id="c-location"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Malkajgiri, Safilguda, Secunderabad"
                        className="mt-2 w-full border border-[#F5F1E8]/18 bg-[#141414] px-4 py-3 text-sm text-[#F5F1E8] placeholder-[#D8CBB8]/40 focus:border-[#C6A477] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <span className="block text-xs tracking-[0.14em] text-[#C6A477]">
                      Property Type
                    </span>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {PROPERTY_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setPropertyType(type)}
                          className={`cursor-pointer border px-3 py-2.5 text-xs transition-colors ${
                            propertyType === type
                              ? 'border-[#C6A477] bg-[#C6A477] font-semibold text-[#141414]'
                              : 'border-[#F5F1E8]/15 bg-[#141414] text-[#D8CBB8] hover:border-[#C6A477]/55'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs tracking-[0.14em] text-[#C6A477]">
                      Required Interior Design Services *
                    </span>
                    <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                      {PROPOSED_SERVICES.map((svc) => {
                        const checked = selectedServices.includes(svc.title);
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => toggleService(svc.title)}
                            className={`flex cursor-pointer items-center gap-2.5 border px-3 py-2.5 text-left text-xs transition-colors ${
                              checked
                                ? 'border-[#C6A477] bg-[#C6A477]/15 text-[#F5F1E8]'
                                : 'border-[#F5F1E8]/15 bg-[#141414] text-[#D8CBB8] hover:border-[#C6A477]/45'
                            }`}
                            aria-pressed={checked}
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                                checked
                                  ? 'border-[#C6A477] bg-[#C6A477] text-[#141414]'
                                  : 'border-[#F5F1E8]/30'
                              }`}
                            >
                              {checked && <Check className="h-3 w-3" />}
                            </span>
                            <span>{svc.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-size" className="block text-xs tracking-[0.14em] text-[#C6A477]">
                      Approximate Property Size (Optional)
                    </label>
                    <input
                      id="c-size"
                      type="text"
                      value={propertySize}
                      onChange={(e) => setPropertySize(e.target.value)}
                      placeholder="e.g. 2 BHK / 1,250 sq. ft."
                      className="mt-2 w-full border border-[#F5F1E8]/18 bg-[#141414] px-4 py-3 text-sm text-[#F5F1E8] placeholder-[#D8CBB8]/40 focus:border-[#C6A477] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <span className="block text-xs tracking-[0.14em] text-[#C6A477]">
                      Estimated Budget (Enquiry Range)
                    </span>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {BUDGET_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setBudget(opt)}
                          className={`cursor-pointer border px-3 py-2.5 text-xs tabular-nums transition-colors ${
                            budget === opt
                              ? 'border-[#C6A477] bg-[#C6A477] font-semibold text-[#141414]'
                              : 'border-[#F5F1E8]/15 bg-[#141414] text-[#D8CBB8] hover:border-[#C6A477]/55'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 text-[11px] text-[#D8CBB8]/60">
                      Customer enquiry options only — not business pricing quotes.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="c-timeline" className="block text-xs tracking-[0.14em] text-[#C6A477]">
                      Preferred Project Timeline
                    </label>
                    <select
                      id="c-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="mt-2 w-full border border-[#F5F1E8]/18 bg-[#141414] px-4 py-3 text-sm text-[#F5F1E8] focus:border-[#C6A477] focus:outline-none"
                    >
                      {TIMELINE_OPTIONS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="c-notes" className="block text-xs tracking-[0.14em] text-[#C6A477]">
                      Additional Requirements (Optional)
                    </label>
                    <textarea
                      id="c-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share preferred colors, materials, or inspiration notes..."
                      className="mt-2 w-full border border-[#F5F1E8]/18 bg-[#141414] px-4 py-3 text-sm text-[#F5F1E8] placeholder-[#D8CBB8]/40 focus:border-[#C6A477] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {error && (
                <p role="alert" className="mt-5 border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
                  {error}
                </p>
              )}

              {preparedUrl && (
                <div className="mt-5 border border-[#25D366]/40 bg-[#25D366]/10 p-4 text-xs text-[#F5F1E8]">
                  <p className="font-medium">
                    Your WhatsApp message is ready. Please tap Send inside WhatsApp to complete your enquiry.
                  </p>
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#25D366] underline underline-offset-4"
                  >
                    Re-open WhatsApp Message
                  </a>
                </div>
              )}

              {/* Actions */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F1E8]/10 pt-6">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex cursor-pointer items-center gap-2 border border-[#F5F1E8]/20 px-4 py-2.5 text-xs text-[#D8CBB8] hover:border-[#C6A477] hover:text-[#F5F1E8]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back
                  </button>
                ) : (
                  <span className="text-[11px] text-[#D8CBB8]/55">
                    Step 0{step} of 03
                  </span>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex cursor-pointer items-center gap-2 bg-[#C6A477] px-6 py-3 text-xs font-semibold tracking-wider text-[#141414] transition-colors hover:bg-[#D9BE98]"
                  >
                    Continue
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 bg-[#25D366] px-6 py-3 text-xs font-semibold tracking-wider text-[#141414] transition-opacity hover:opacity-90"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Enquiry on WhatsApp
                  </button>
                )}
              </div>

              <p className="mt-5 text-[11px] leading-relaxed text-[#D8CBB8]/55">
                Privacy notice: Your entered details are only used to compose a prefilled WhatsApp message on your device. No information is stored on a server or sent until you press Send inside WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
