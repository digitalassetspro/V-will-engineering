import React, { useEffect, useState } from 'react';
import { CheckCircle2, Phone, MessageCircle, Send } from 'lucide-react';
import {
  BUDGET_BANDS,
  BUSINESS,
  PROJECT_TYPES,
  SERVICES,
  TAMIL_NADU_DISTRICTS,
  TAMIL_SUPPORT_COPY,
  TIMELINE_OPTIONS,
} from '../data/siteData';
import { trackEvent } from '../lib/analytics';

interface EnquiryFormProps {
  defaultService?: string;
  defaultDistrict?: string;
  sourcePage?: string;
  showTamilHelper?: boolean;
  onNavigatePrivacy?: () => void;
}

interface FormState {
  name: string;
  mobile: string;
  service: string;
  district: string;
  otherDistrict: string;
  projectType: string;
  budgetBand: string;
  startTimeline: string;
  projectArea: string;
  description: string;
  consentGiven: boolean;
  company_website: string; // honeypot
}

interface SubmissionSuccess {
  referenceId: string;
  assignedDesk: string;
  duplicate: boolean;
  whatsappDelivered: boolean;
  whatsappUrl: string;
  whatsappMessage: string;
  message: string;
}

export function EnquiryForm({
  defaultService = '',
  defaultDistrict = '',
  sourcePage = '/',
  showTamilHelper = false,
  onNavigatePrivacy,
}: EnquiryFormProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  const [form, setForm] = useState<FormState>({
    name: '',
    mobile: '',
    service: defaultService,
    district: defaultDistrict,
    otherDistrict: '',
    projectType: '',
    budgetBand: '',
    startTimeline: '',
    projectArea: '',
    description: '',
    consentGiven: true,
    company_website: '',
  });

  useEffect(() => {
    if (defaultService) {
      setForm((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  useEffect(() => {
    if (defaultDistrict) {
      const matched = TAMIL_NADU_DISTRICTS.find(
        (d) => d.toLowerCase() === defaultDistrict.toLowerCase()
      );
      setForm((prev) => ({
        ...prev,
        district: matched || 'Other District in Tamil Nadu',
        otherDistrict: matched ? '' : defaultDistrict,
      }));
    }
  }, [defaultDistrict]);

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
    if (serverError) setServerError('');
  };

  const validate = (): boolean => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 letters).';
    }
    const digits = form.mobile.replace(/\D/g, '');
    const validPhone =
      (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) ||
      (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) ||
      (digits.length === 11 && digits.startsWith('0') && /^[6-9]\d{9}$/.test(digits.slice(1)));
    if (!validPhone) {
      errors.mobile = 'Enter a valid 10-digit Indian mobile number (e.g., 98400 12345).';
    }
    if (!form.service) {
      errors.service = 'Please select the service you need.';
    }
    if (!form.district) {
      errors.district = 'Please select your project district or city.';
    }
    if (form.district === 'Other District in Tamil Nadu' && form.otherDistrict.trim().length < 2) {
      errors.otherDistrict = 'Please enter your project town or district name.';
    }
    if (!form.consentGiven) {
      errors.consentGiven = 'Please confirm permission so V-Will Engineering can connect with you on WhatsApp or phone.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setServerError('');

    const effectiveDistrict =
      form.district === 'Other District in Tamil Nadu' ? form.otherDistrict.trim() : form.district;
    const referenceId = `VW-${new Date().getFullYear().toString().slice(-2)}${Math.random()
      .toString(36)
      .slice(2, 8)
      .toUpperCase()}`;

    const chennaiBelt = new Set(['Chennai', 'Chengalpattu', 'Kanchipuram', 'Tiruvallur', 'Vellore']);
    const westBelt = new Set(['Coimbatore', 'Tiruppur', 'Erode', 'Salem', 'Hosur / Krishnagiri']);
    const assignedDesk = chennaiBelt.has(effectiveDistrict)
      ? `Chennai & North TN Desk (${form.service})`
      : westBelt.has(effectiveDistrict)
        ? `Western TN Engineering Desk (${form.service})`
        : `Central & South TN Desk (${form.service})`;

    const lines = [
      'Hello V-Will Engineering Team,',
      `New Construction Project Enquiry (${referenceId})`,
      '',
      `Name: ${form.name.trim()}`,
      `Mobile: ${form.mobile.trim()}`,
      `Service Needed: ${form.service}`,
      `Location: ${effectiveDistrict}`,
    ];
    if (form.projectType) lines.push(`Property Type: ${form.projectType}`);
    if (form.budgetBand) lines.push(`Approx. Budget: ${form.budgetBand}`);
    if (form.startTimeline) lines.push(`Start Timeline: ${form.startTimeline}`);
    if (form.projectArea.trim()) lines.push(`Approx. Area: ${form.projectArea.trim()}`);
    if (form.description.trim()) lines.push(`Project Note: ${form.description.trim()}`);
    lines.push('');
    lines.push(`Desk: ${assignedDesk}`);

    const whatsappMessage = lines.join('\n');
    const whatsappUrl = `https://wa.me/918971212228?text=${encodeURIComponent(whatsappMessage)}`;

    // Brief settling delay for smooth button feedback
    await new Promise((resolve) => setTimeout(resolve, 250));

    trackEvent('generate_lead', {
      service: form.service,
      district: effectiveDistrict,
      source_page: sourcePage,
      mode: 'client_preview',
    });

    setSuccess({
      referenceId,
      assignedDesk,
      duplicate: false,
      whatsappDelivered: false,
      whatsappUrl,
      whatsappMessage,
      message: 'Thanks for reaching out!',
    });
    setSubmitting(false);
  };

  if (success) {
    return (
      <div
        className="bg-white border border-[#0B493B]/35 rounded-sm p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#0B493B] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-[#0B493B]">
              Enquiry Submitted · Reference {success.referenceId}
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-[#202724] mt-1">
              Thanks for Reaching Out!
            </h3>
            <p className="text-sm text-[#454F4B] mt-2 leading-relaxed">
              {success.whatsappDelivered
                ? `Your construction enquiry has been delivered directly to V-Will Engineering on WhatsApp (${BUSINESS.phoneDisplay}). Our team (${success.assignedDesk}) will review your project and connect with you shortly.`
                : `Your construction enquiry has been recorded for ${success.assignedDesk}. Tap the button below to open your pre-filled message directly in V-Will Engineering's WhatsApp chat (${BUSINESS.phoneDisplay}).`}
            </p>
          </div>
        </div>

        {/* Clean Formatted WhatsApp Summary Preview */}
        {success.whatsappMessage && (
          <div className="mt-5 bg-[#F7F5EF] border border-[#B9B9B1]/60 rounded-sm p-4">
            <p className="text-xs font-semibold text-[#0B493B] mb-2">
              WhatsApp Enquiry Summary
            </p>
            <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#202724] leading-relaxed">
              {success.whatsappMessage}
            </pre>
          </div>
        )}

        <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">
          <a
            href={success.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('click_whatsapp', { location: 'form_success_handoff' })}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#F7F5EF] bg-[#0B493B] hover:bg-[#07352B] rounded-sm transition-colors min-h-[48px]"
          >
            <MessageCircle className="w-4 h-4 text-[#C6A46A]" />
            <span>
              {success.whatsappDelivered
                ? 'Continue in V-Will WhatsApp Chat'
                : 'Open V-Will WhatsApp Chat'}
            </span>
          </a>

          <a
            href={BUSINESS.phoneHref}
            onClick={() => trackEvent('click_call', { location: 'form_success' })}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#202724] bg-[#EFECE3] hover:bg-[#E4DFD2] border border-[#B9B9B1] rounded-sm transition-colors min-h-[48px]"
          >
            <Phone className="w-4 h-4 text-[#0B493B]" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSuccess(null);
              setForm((prev) => ({
                ...prev,
                description: '',
                projectArea: '',
              }));
            }}
            className="inline-flex items-center justify-center px-3 py-3 text-sm font-medium text-[#454F4B] hover:text-[#202724] underline underline-offset-4 cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#B9B9B1]/80 rounded-sm p-6 sm:p-8"
    >
      <div className="pb-5 mb-6 border-b border-[#B9B9B1]/45">
        <p className="text-xs font-semibold text-[#0B493B]">
          Simple Construction Project Qualification · Direct to V-Will WhatsApp
        </p>
        <h3 className="text-lg sm:text-xl font-bold text-[#202724] mt-1">
          Tell Us About Your Construction Requirement
        </h3>
      </div>

      {showTamilHelper && (
        <p className="font-tamil text-sm text-[#0B493B] bg-[#F7F5EF] border border-[#0B493B]/20 px-4 py-3 rounded-sm mb-6 leading-relaxed">
          {TAMIL_SUPPORT_COPY.formNote}
        </p>
      )}

      {/* Honeypot Field */}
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

      {serverError && (
        <div
          role="alert"
          className="mb-5 p-4 rounded-sm bg-red-50 border border-red-300 text-sm text-red-900"
        >
          {serverError}
        </div>
      )}

      <div className="space-y-5">
        {/* Row 1: Name & Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="vw-name" className="block text-sm font-semibold text-[#202724] mb-1.5">
              Your Name <span className="text-red-700">*</span>
            </label>
            <input
              id="vw-name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="e.g., S. Karthikeyan"
              aria-invalid={Boolean(fieldErrors.name)}
              className="w-full min-h-[46px] px-3.5 py-2.5 text-base text-[#202724] bg-[#F7F5EF]/60 border border-[#B9B9B1] rounded-sm focus:bg-white focus:border-[#0B493B] focus:outline-none"
            />
            {fieldErrors.name && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="vw-mobile" className="block text-sm font-semibold text-[#202724] mb-1.5">
              WhatsApp / Mobile Number <span className="text-red-700">*</span>
            </label>
            <input
              id="vw-mobile"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              value={form.mobile}
              onChange={(e) => updateField('mobile', e.target.value)}
              placeholder="10-digit mobile number"
              aria-invalid={Boolean(fieldErrors.mobile)}
              className="w-full min-h-[46px] px-3.5 py-2.5 text-base text-[#202724] bg-[#F7F5EF]/60 border border-[#B9B9B1] rounded-sm focus:bg-white focus:border-[#0B493B] focus:outline-none tabular-nums"
            />
            {fieldErrors.mobile && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.mobile}</p>
            )}
          </div>
        </div>

        {/* Row 2: Service & District */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="vw-service" className="block text-sm font-semibold text-[#202724] mb-1.5">
              Work / Service Needed <span className="text-red-700">*</span>
            </label>
            <select
              id="vw-service"
              required
              value={form.service}
              onChange={(e) => updateField('service', e.target.value)}
              aria-invalid={Boolean(fieldErrors.service)}
              className="w-full min-h-[46px] px-3.5 py-2.5 text-base text-[#202724] bg-[#F7F5EF]/60 border border-[#B9B9B1] rounded-sm focus:bg-white focus:border-[#0B493B] focus:outline-none"
            >
              <option value="">Select engineering service</option>
              {SERVICES.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
              <option value="Multiple Services">Multiple Services</option>
              <option value="Not Sure – Need Guidance">Not Sure – Need Guidance</option>
            </select>
            {fieldErrors.service && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.service}</p>
            )}
          </div>

          <div>
            <label htmlFor="vw-district" className="block text-sm font-semibold text-[#202724] mb-1.5">
              Project Location (Tamil Nadu) <span className="text-red-700">*</span>
            </label>
            <select
              id="vw-district"
              required
              value={form.district}
              onChange={(e) => updateField('district', e.target.value)}
              aria-invalid={Boolean(fieldErrors.district)}
              className="w-full min-h-[46px] px-3.5 py-2.5 text-base text-[#202724] bg-[#F7F5EF]/60 border border-[#B9B9B1] rounded-sm focus:bg-white focus:border-[#0B493B] focus:outline-none"
            >
              <option value="">Select district / city</option>
              {TAMIL_NADU_DISTRICTS.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
            {fieldErrors.district && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.district}</p>
            )}
          </div>
        </div>

        {form.district === 'Other District in Tamil Nadu' && (
          <div>
            <label htmlFor="vw-other-district" className="block text-sm font-semibold text-[#202724] mb-1.5">
              Enter Your Town / District <span className="text-red-700">*</span>
            </label>
            <input
              id="vw-other-district"
              type="text"
              required
              value={form.otherDistrict}
              onChange={(e) => updateField('otherDistrict', e.target.value)}
              placeholder="e.g., Kumbakonam, Pollachi, Sivakasi"
              className="w-full min-h-[46px] px-3.5 py-2.5 text-base text-[#202724] bg-[#F7F5EF]/60 border border-[#B9B9B1] rounded-sm focus:bg-white focus:border-[#0B493B] focus:outline-none"
            />
            {fieldErrors.otherDistrict && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.otherDistrict}</p>
            )}
          </div>
        )}

        {/* Row 3: Quick Qualification (Property Type, Budget, Start Timeline) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="vw-project-type" className="block text-sm font-semibold text-[#202724] mb-1.5">
              Property Type
            </label>
            <select
              id="vw-project-type"
              value={form.projectType}
              onChange={(e) => updateField('projectType', e.target.value)}
              className="w-full min-h-[46px] px-3 py-2.5 text-sm text-[#202724] bg-[#F7F5EF]/60 border border-[#B9B9B1] rounded-sm focus:bg-white focus:border-[#0B493B] focus:outline-none"
            >
              <option value="">Select type</option>
              {PROJECT_TYPES.map((pt) => (
                <option key={pt} value={pt}>
                  {pt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="vw-budget" className="block text-sm font-semibold text-[#202724] mb-1.5">
              Approx. Budget
            </label>
            <select
              id="vw-budget"
              value={form.budgetBand}
              onChange={(e) => updateField('budgetBand', e.target.value)}
              className="w-full min-h-[46px] px-3 py-2.5 text-sm text-[#202724] bg-[#F7F5EF]/60 border border-[#B9B9B1] rounded-sm focus:bg-white focus:border-[#0B493B] focus:outline-none"
            >
              <option value="">Select budget</option>
              {BUDGET_BANDS.map((band) => (
                <option key={band} value={band}>
                  {band}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="vw-timeline" className="block text-sm font-semibold text-[#202724] mb-1.5">
              Start Timeline
            </label>
            <select
              id="vw-timeline"
              value={form.startTimeline}
              onChange={(e) => updateField('startTimeline', e.target.value)}
              className="w-full min-h-[46px] px-3 py-2.5 text-sm text-[#202724] bg-[#F7F5EF]/60 border border-[#B9B9B1] rounded-sm focus:bg-white focus:border-[#0B493B] focus:outline-none"
            >
              <option value="">Select timeline</option>
              {TIMELINE_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 4: Optional Area & Short Note */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-1">
            <label htmlFor="vw-area" className="block text-sm font-semibold text-[#202724] mb-1.5">
              Approx. Area (Optional)
            </label>
            <input
              id="vw-area"
              type="text"
              value={form.projectArea}
              onChange={(e) => updateField('projectArea', e.target.value)}
              placeholder="e.g., 5,000 sq. ft."
              className="w-full min-h-[46px] px-3.5 py-2.5 text-base text-[#202724] bg-[#F7F5EF]/60 border border-[#B9B9B1] rounded-sm focus:bg-white focus:border-[#0B493B] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="vw-desc" className="block text-sm font-semibold text-[#202724] mb-1.5">
              Short Project Requirement (Optional)
            </label>
            <input
              id="vw-desc"
              type="text"
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="e.g., Terrace waterproofing, factory epoxy floor, or new G+2 building"
              className="w-full min-h-[46px] px-3.5 py-2.5 text-base text-[#202724] bg-[#F7F5EF]/60 border border-[#B9B9B1] rounded-sm focus:bg-white focus:border-[#0B493B] focus:outline-none"
            />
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
              I agree to let V-Will Engineering Private Limited contact me via WhatsApp or phone regarding this construction enquiry, in line with the{' '}
              <button
                type="button"
                onClick={() => onNavigatePrivacy?.()}
                className="text-[#0B493B] font-semibold underline underline-offset-2 cursor-pointer"
              >
                Privacy Policy
              </button>
              .
            </span>
          </label>
          {fieldErrors.consentGiven && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.consentGiven}</p>
          )}
        </div>

        {/* Single Clear Submit Action */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#454F4B]">
            Your details go straight to V-Will Engineering WhatsApp ({BUSINESS.phoneDisplay}).
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#F7F5EF] bg-[#0B493B] hover:bg-[#07352B] disabled:opacity-60 rounded-sm transition-colors whitespace-nowrap min-h-[48px] cursor-pointer"
          >
            <Send className="w-4 h-4 text-[#C6A46A]" />
            <span>{submitting ? 'Sending to WhatsApp...' : 'Send Enquiry to WhatsApp'}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
