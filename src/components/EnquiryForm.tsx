import React, { useEffect, useState } from 'react';
import { CheckCircle2, Phone, MessageCircle, Send } from 'lucide-react';
import {
  BUSINESS,
  SOUTH_INDIA_CITIES_SUGGESTIONS,
  UI_COPY,
  type Lang,
} from '../data/siteData';
import { trackEvent } from '../lib/analytics';

interface EnquiryFormProps {
  defaultCity?: string;
  defaultServiceContext?: string;
  sourcePage?: string;
  lang?: Lang;
  onNavigatePrivacy?: () => void;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  city: string;
  consentGiven: boolean;
  company_website: string; // honeypot
}

interface SubmissionSuccess {
  referenceId: string;
  whatsappUrl: string;
  summaryText: string;
}

export function EnquiryForm({
  defaultCity = '',
  defaultServiceContext = '',
  sourcePage = '/',
  lang = 'en',
  onNavigatePrivacy,
}: EnquiryFormProps) {
  const t = UI_COPY[lang];
  const isTa = lang === 'ta';

  const [hasStarted, setHasStarted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    city: defaultCity,
    consentGiven: true,
    company_website: '',
  });

  useEffect(() => {
    if (defaultCity) {
      setForm((prev) => ({ ...prev, city: defaultCity }));
    }
  }, [defaultCity]);

  const markFormStarted = () => {
    if (!hasStarted) {
      setHasStarted(true);
      trackEvent('form_start', { source_page: sourcePage });
    }
  };

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    markFormStarted();
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const errors: Record<string, string> = {};

    if (form.name.trim().length < 2) {
      errors.name = isTa
        ? 'தயவுசெய்து உங்கள் பெயரை உள்ளிடவும் (குறைந்தது 2 எழுத்துக்கள்).'
        : 'Please enter your full name (at least 2 characters).';
    }

    const digits = form.phone.replace(/\D/g, '');
    const validPhone =
      (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) ||
      (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) ||
      (digits.length === 11 && digits.startsWith('0') && /^[6-9]\d{9}$/.test(digits.slice(1)));
    if (!validPhone) {
      errors.phone = isTa
        ? 'சரியான 10 இலக்க இந்திய மொபைல் எண்ணை உள்ளிடவும்.'
        : 'Please enter a valid 10-digit Indian phone number.';
    }

    const emailTrimmed = form.email.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailTrimmed);
    if (!validEmail) {
      errors.email = isTa
        ? 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும் (எ.கா., name@company.com).'
        : 'Please enter a valid email address (e.g., name@company.com).';
    }

    if (form.city.trim().length < 2) {
      errors.city = isTa
        ? 'தென்னிந்தியாவில் உள்ள உங்கள் நகரத்தை உள்ளிடவும்.'
        : 'Please enter your project city in South India.';
    }

    if (!form.consentGiven) {
      errors.consentGiven = isTa
        ? 'தொடர்பு கொள்ள அனுமதிப் பெட்டியைத் தேர்ந்தெடுக்கவும்.'
        : 'Please confirm permission for V-Will Engineering to contact you regarding this enquiry.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.company_website.trim().length > 0) return;
    if (!validate()) return;

    setSubmitting(true);

    const referenceId = `VW-${new Date().getFullYear().toString().slice(-2)}${Math.random()
      .toString(36)
      .slice(2, 8)
      .toUpperCase()}`;

    const lines = [
      'Hello V-Will Engineering Team,',
      `New Commercial Project Enquiry (${referenceId})`,
      '',
      `Name: ${form.name.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `City: ${form.city.trim()}`,
    ];
    if (defaultServiceContext) {
      lines.push(`Service Page Context: ${defaultServiceContext}`);
    }

    const summaryText = lines.join('\n');
    const whatsappUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(summaryText)}`;

    await new Promise((resolve) => setTimeout(resolve, 260));

    trackEvent('generate_lead', {
      city: form.city.trim(),
      source_page: sourcePage,
      service_context: defaultServiceContext || 'general',
    });

    setSuccess({
      referenceId,
      whatsappUrl,
      summaryText,
    });
    setSubmitting(false);
  };

  if (success) {
    return (
      <div
        className="bg-white border border-[#0B493B]/35 rounded-sm p-6 sm:p-8 shadow-sm"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#0B493B] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-[#0B493B] tabular-nums">
              {t.formSuccessEyebrow} {success.referenceId}
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-[#202724] mt-1">
              {t.formSuccessTitle}
            </h3>
            <p className="text-sm text-[#454F4B] mt-2 leading-relaxed">
              {t.formSuccessBody}
            </p>
          </div>
        </div>

        <div className="mt-5 bg-[#F7F5EF] border border-[#B9B9B1]/60 rounded-sm p-4">
          <p className="text-xs font-semibold text-[#0B493B] mb-2">
            {t.formSuccessSummaryTitle}
          </p>
          <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#202724] leading-relaxed">
            {success.summaryText}
          </pre>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">
          <a
            href={success.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('click_whatsapp', { location: 'form_success_handoff' })}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#F7F5EF] bg-[#0B493B] hover:bg-[#07352B] rounded-sm transition-colors min-h-[48px]"
          >
            <MessageCircle className="w-4 h-4 text-[#C6A46A]" />
            <span>{t.formSuccessWaCta}</span>
          </a>

          <a
            href={BUSINESS.phoneHref}
            onClick={() => trackEvent('click_call', { location: 'form_success' })}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#202724] bg-[#EFECE3] hover:bg-[#E4DFD2] border border-[#B9B9B1] rounded-sm transition-colors min-h-[48px]"
          >
            <Phone className="w-4 h-4 text-[#0B493B]" />
            <span>
              {t.formSuccessCallCta} {BUSINESS.phoneDisplay}
            </span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSuccess(null);
              setForm({
                name: '',
                phone: '',
                email: '',
                city: defaultCity,
                consentGiven: true,
                company_website: '',
              });
            }}
            className="inline-flex items-center justify-center px-3 py-3 text-sm font-medium text-[#454F4B] hover:text-[#202724] underline underline-offset-4 cursor-pointer"
          >
            {t.formSuccessReset}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#B9B9B1]/80 rounded-sm p-6 sm:p-8 shadow-sm"
    >
      <div className="pb-5 mb-6 border-b border-[#B9B9B1]/45">
        <p className="text-xs font-semibold text-[#0B493B]">{t.formEyebrow}</p>
        <h3 className="text-lg sm:text-xl font-bold text-[#202724] mt-1">{t.formTitle}</h3>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this blank</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.company_website}
          onChange={(e) => setForm((prev) => ({ ...prev, company_website: e.target.value }))}
        />
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Name */}
          <div>
            <label htmlFor="vw-name" className="block text-sm font-semibold text-[#202724] mb-1.5">
              {t.formNameLabel} <span className="text-red-700">*</span>
            </label>
            <input
              id="vw-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder={t.formNamePlaceholder}
              aria-invalid={Boolean(fieldErrors.name)}
              className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#202724] bg-[#F7F5EF]/60 border border-[#B9B9B1] rounded-sm focus:bg-white focus:border-[#0B493B] focus:outline-none transition-colors"
            />
            {fieldErrors.name && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.name}</p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="vw-phone" className="block text-sm font-semibold text-[#202724] mb-1.5">
              {t.formPhoneLabel} <span className="text-red-700">*</span>
            </label>
            <input
              id="vw-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder={t.formPhonePlaceholder}
              aria-invalid={Boolean(fieldErrors.phone)}
              className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#202724] bg-[#F7F5EF]/60 border border-[#B9B9B1] rounded-sm focus:bg-white focus:border-[#0B493B] focus:outline-none tabular-nums transition-colors"
            />
            {fieldErrors.phone && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Email */}
          <div>
            <label htmlFor="vw-email" className="block text-sm font-semibold text-[#202724] mb-1.5">
              {t.formEmailLabel} <span className="text-red-700">*</span>
            </label>
            <input
              id="vw-email"
              name="email"
              type="email"
              inputMode="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder={t.formEmailPlaceholder}
              aria-invalid={Boolean(fieldErrors.email)}
              className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#202724] bg-[#F7F5EF]/60 border border-[#B9B9B1] rounded-sm focus:bg-white focus:border-[#0B493B] focus:outline-none transition-colors"
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.email}</p>
            )}
          </div>

          {/* City */}
          <div>
            <label htmlFor="vw-city" className="block text-sm font-semibold text-[#202724] mb-1.5">
              {t.formCityLabel} <span className="text-red-700">*</span>
            </label>
            <input
              id="vw-city"
              name="city"
              type="text"
              list="south-india-cities"
              required
              autoComplete="address-level2"
              value={form.city}
              onChange={(e) => updateField('city', e.target.value)}
              placeholder={t.formCityPlaceholder}
              aria-invalid={Boolean(fieldErrors.city)}
              className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#202724] bg-[#F7F5EF]/60 border border-[#B9B9B1] rounded-sm focus:bg-white focus:border-[#0B493B] focus:outline-none transition-colors"
            />
            <datalist id="south-india-cities">
              {SOUTH_INDIA_CITIES_SUGGESTIONS.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
            {fieldErrors.city && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.city}</p>
            )}
          </div>
        </div>

        {/* Consent */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.consentGiven}
              onChange={(e) => updateField('consentGiven', e.target.checked)}
              className="mt-1 w-4 h-4 accent-[#0B493B] shrink-0"
            />
            <span className="text-xs text-[#454F4B] leading-relaxed">
              {t.formConsent}{' '}
              <button
                type="button"
                onClick={() => onNavigatePrivacy?.()}
                className="text-[#0B493B] font-semibold underline underline-offset-2 cursor-pointer"
              >
                {t.formPrivacyLink}
              </button>
              .
            </span>
          </label>
          {fieldErrors.consentGiven && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.consentGiven}</p>
          )}
        </div>

        {/* CTA Button: Submit An Enquiry */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#454F4B]">{t.formHelper}</p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#F7F5EF] bg-[#0B493B] hover:bg-[#07352B] disabled:opacity-60 rounded-sm transition-colors whitespace-nowrap min-h-[50px] cursor-pointer"
          >
            <Send className="w-4 h-4 text-[#C6A46A]" />
            <span>{submitting ? t.formSubmitting : t.formSubmit}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
