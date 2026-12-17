import React from 'react';
import { ArrowRight, Check, ChevronRight, Phone } from 'lucide-react';
import {
  BUSINESS,
  PROCESS_STEPS,
  PROJECT_PORTFOLIO,
  SERVICES,
  UI_COPY,
  type Lang,
  type ServiceItem,
} from '../data/siteData';
import { ServiceVisual } from '../components/ServiceVisual';
import { EnquiryForm } from '../components/EnquiryForm';
import { Tilt3DCard } from '../components/LuxuryMotion';
import { trackEvent } from '../lib/analytics';

interface ServiceDetailPageProps {
  service: ServiceItem;
  lang: Lang;
  onNavigate: (path: string, sectionId?: string) => void;
}

export function ServiceDetailPage({ service, lang, onNavigate }: ServiceDetailPageProps) {
  const isTa = lang === 'ta';
  const t = UI_COPY[lang];

  const relatedProjects = PROJECT_PORTFOLIO.filter(
    (p) => p.relatedServiceSlug === service.slug || p.category === service.category
  ).slice(0, 2);

  const otherServices = SERVICES.filter((s) => s.id !== service.id).slice(0, 4);

  const scrollToServiceForm = () => {
    const el = document.getElementById('service-enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      <section className="bg-[#F7F5EF] pt-6 pb-14 sm:pt-8 sm:pb-16 border-b border-[#B9B9B1]/50">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#454F4B] mb-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-[#0B493B]"
            >
              {t.navHome}
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-[#B9B9B1]" />
            <a
              href="/#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'services');
              }}
              className="hover:text-[#0B493B]"
            >
              {t.navServices}
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-[#B9B9B1]" />
            <span className="text-[#202724] font-semibold">
              {isTa ? service.tamilName : service.name}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-semibold text-[#0B493B]">
                {service.index} · {isTa ? service.categoryTa : service.category} ·{' '}
                {isTa ? 'தென்னிந்தியா' : 'South India'}
              </p>
              <h1
                className="mt-2 font-display font-extrabold text-[#202724] tracking-tight leading-[1.12]"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
              >
                {isTa
                  ? `தென்னிந்தியாவில் ${service.tamilName}`
                  : `${service.name} for Commercial & Industrial Properties in South India`}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#454F4B] leading-relaxed max-w-[60ch]">
                {isTa ? service.summaryTa : service.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-[#B9B9B1]/50 flex flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm font-semibold text-[#202724]">
                <span>{t.heroEyebrow}</span>
                <span className="text-[#C6A46A]" aria-hidden="true">·</span>
                <span>{t.heroProof1}</span>
                <span className="text-[#C6A46A]" aria-hidden="true">·</span>
                <span>{t.heroProof3}</span>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3.5">
                <button
                  type="button"
                  onClick={scrollToServiceForm}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#F7F5EF] bg-[#0B493B] hover:bg-[#07352B] rounded-sm transition-colors min-h-[48px] cursor-pointer"
                >
                  <span>{t.formSubmit}</span>
                  <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
                </button>
                <a
                  href={BUSINESS.phoneHref}
                  onClick={() => trackEvent('click_call', { location: `service_${service.slug}` })}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#202724] bg-white hover:bg-[#EFECE3] border border-[#202724]/30 rounded-sm transition-colors min-h-[48px]"
                >
                  <Phone className="w-4 h-4 text-[#0B493B]" />
                  <span>{t.heroSecondaryCta}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <Tilt3DCard intensity={4} className="h-full">
                <div className="rounded-sm overflow-hidden border border-[#B9B9B1]/70 h-full shadow-lg">
                  <ServiceVisual
                    service={service}
                    className="w-full h-full min-h-[260px] aspect-[4/3]"
                    showIllustrativeCaption
                  />
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-[#B9B9B1]/45">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#202724]">
              {isTa ? `${service.tamilName} யாருக்குத் தேவை?` : `Who Needs ${service.name}?`}
            </h2>
            <p className="text-sm sm:text-base text-[#454F4B] leading-relaxed">
              {isTa ? service.whoNeedsItTa : service.whoNeedsIt}
            </p>
            <div className="pt-4 border-t border-[#B9B9B1]/45">
              <h3 className="text-sm font-bold text-[#0B493B] mb-3">
                {isTa ? 'செலவைத் தீர்மானிக்கும் காரணிகள்' : 'What Affects Project Cost?'}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#454F4B]">
                {(isTa ? service.costFactorsTa : service.costFactors).map((factor) => (
                  <li key={factor} className="flex items-start gap-2.5">
                    <span className="text-[#C6A46A] font-bold" aria-hidden="true">·</span>
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#F7F5EF] border border-[#B9B9B1]/60 rounded-sm p-6">
            <h2 className="text-lg font-bold text-[#202724] mb-4">
              {isTa ? 'முக்கிய வணிகப் பயன்பாடுகள்' : 'Typical Commercial Applications'}
            </h2>
            <ul className="space-y-3 text-sm text-[#454F4B]">
              {(isTa ? service.typicalApplicationsTa : service.typicalApplications).map((app) => (
                <li key={app} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0B493B] shrink-0 mt-0.5" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 bg-[#0B493B] text-[#F7F5EF] rounded-sm p-6">
            <h2 className="text-lg font-bold text-[#F7F5EF] mb-4">
              {isTa ? 'முக்கிய வேலை அளவு' : 'Core Scope of Work'}
            </h2>
            <ul className="space-y-3 text-sm text-[#F7F5EF]/90">
              {(isTa ? service.scopeOfWorkTa : service.scopeOfWork).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C6A46A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#EFECE3] border-b border-[#B9B9B1]/55">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202724]">
            {isTa ? 'எங்கள் செயல்பாட்டு முறை' : `How We Execute ${service.name} Projects`}
          </h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((st) => (
              <div key={st.step} className="bg-white border border-[#B9B9B1]/70 rounded-sm p-5">
                <span className="font-display text-xl font-extrabold text-[#C6A46A] tabular-nums">
                  {st.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#202724]">
                  {isTa ? st.titleTa : st.title}
                </h3>
                <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                  {isTa ? st.descriptionTa : st.description}
                </p>
              </div>
            ))}
          </div>

          {relatedProjects.length > 0 && (
            <div className="mt-12 pt-10 border-t border-[#B9B9B1]/55">
              <h2 className="text-xl font-bold text-[#202724] mb-5">
                {isTa ? 'தொடர்புடைய திட்ட மாதிரி' : 'Related Engineering Scope Reference'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedProjects.map((proj) => (
                  <div
                    key={proj.slug}
                    className="bg-white border border-[#B9B9B1]/70 rounded-sm p-6 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs text-[#0B493B] font-semibold">
                        {isTa ? proj.categoryTa : proj.category} ·{' '}
                        {isTa ? proj.regionTa : proj.region}
                      </p>
                      <h3 className="mt-1.5 text-lg font-bold text-[#202724]">
                        {isTa ? proj.titleTa : proj.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                        {proj.challenge}
                      </p>
                      <p className="mt-3 text-sm text-[#202724] leading-relaxed">
                        <strong>Outcome focus:</strong> {proj.outcome}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="service-enquiry" className="py-16 bg-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#0B493B]">
                {isTa ? service.tamilName : `${service.name} Questions`}
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#202724]">
                {isTa ? `${service.tamilName} குறித்து ஆலோசிக்க` : `Discuss Your ${service.name} Requirement`}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#454F4B] leading-relaxed">
                {t.ctaSub}
              </p>
            </div>

            <div className="space-y-4">
              {service.faqs.map((f) => (
                <div key={f.q} className="bg-white border border-[#B9B9B1]/70 rounded-sm p-5">
                  <h3 className="text-sm font-bold text-[#202724]">{isTa ? f.qTa : f.q}</h3>
                  <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                    {isTa ? f.aTa : f.a}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#B9B9B1]/50">
              <p className="text-xs font-semibold text-[#454F4B] mb-3">
                {isTa ? 'பிற V-Will சேவைகள்' : 'Explore Other V-Will Services'}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {otherServices.map((s) => (
                  <a
                    key={s.id}
                    href={`/${s.slug}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/${s.slug}/`);
                    }}
                    className="text-[#0B493B] font-medium hover:underline underline-offset-4"
                  >
                    {isTa ? s.tamilName : s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              defaultServiceContext={service.name}
              sourcePage={`/${service.slug}/`}
              lang={lang}
              onNavigatePrivacy={() => onNavigate('/privacy-policy/')}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
