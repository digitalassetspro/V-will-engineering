import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Droplets,
  Hammer,
  HardHat,
  Layers,
  LayoutGrid,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BUSINESS,
  CUSTOMER_PROBLEMS,
  HOMEPAGE_FAQS,
  LEADERSHIP,
  PROCESS_STEPS,
  PROJECT_PORTFOLIO,
  SERVICES,
  UI_COPY,
  WHY_CHOOSE_PILLARS,
  type Lang,
  type ProjectCaseStudy,
  type ServiceItem,
} from '../data/siteData';
import { ServiceVisual } from '../components/ServiceVisual';
import { TrustStatNumber } from '../components/TrustStatNumber';
import { SouthIndiaCoverage } from '../components/SouthIndiaCoverage';
import { EnquiryForm } from '../components/EnquiryForm';
import { ProjectLightbox } from '../components/ProjectLightbox';
import {
  ArchitecturalGridBackdrop,
  ArchitecturalReveal,
  Tilt3DCard,
} from '../components/LuxuryMotion';
import { trackEvent } from '../lib/analytics';

interface HomePageProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onNavigate: (path: string, sectionId?: string) => void;
  preselectedCity: string;
  preselectedServiceContext: string;
  onPreselectAndScroll: (opts: { serviceContext?: string; city?: string }) => void;
}

const PORTFOLIO_FILTERS: Array<'All' | ProjectCaseStudy['category']> = [
  'All',
  'Construction',
  'Renovation',
  'Flooring',
  'Waterproofing',
  'Infrastructure',
];

const SERVICE_FILTERS: Array<'All' | ServiceItem['category']> = [
  'All',
  'Construction',
  'Renovation',
  'Flooring',
  'Waterproofing',
  'Infrastructure',
];

function getProblemIcon(id: string) {
  switch (id) {
    case 'new-building':
      return <Building2 className="w-5 h-5 text-[#0B493B]" />;
    case 'renovation-needed':
      return <Hammer className="w-5 h-5 text-[#0B493B]" />;
    case 'water-leakage':
      return <Droplets className="w-5 h-5 text-[#0B493B]" />;
    case 'damaged-floor':
      return <Layers className="w-5 h-5 text-[#0B493B]" />;
    case 'interior-work':
      return <LayoutGrid className="w-5 h-5 text-[#0B493B]" />;
    default:
      return <HardHat className="w-5 h-5 text-[#0B493B]" />;
  }
}

export function HomePage({
  lang,
  onChangeLang,
  onNavigate,
  preselectedCity,
  preselectedServiceContext,
  onPreselectAndScroll,
}: HomePageProps) {
  const t = UI_COPY[lang];
  const isTa = lang === 'ta';
  const prefersReduced = useReducedMotion();

  const [activeServiceFilter, setActiveServiceFilter] =
    useState<'All' | ServiceItem['category']>('All');
  const [activePortfolioFilter, setActivePortfolioFilter] =
    useState<'All' | ProjectCaseStudy['category']>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgError, setHeroImgError] = useState(false);

  const filteredServices =
    activeServiceFilter === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeServiceFilter);

  const filteredProjects =
    activePortfolioFilter === 'All'
      ? PROJECT_PORTFOLIO
      : PROJECT_PORTFOLIO.filter((p) => p.category === activePortfolioFilter);

  const scrollToForm = () => {
    const el = document.getElementById('enquiry-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      {/* 04.02 HERO / HIGH-CONVERSION META ADS FIRST SCREEN */}
      <section className="relative bg-[#F7F5EF] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 border-b border-[#B9B9B1]/45 overflow-hidden">
        <ArchitecturalGridBackdrop />

        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Dominant Proposition Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <p className="text-xs sm:text-sm font-semibold text-[#0B493B] tracking-wide">
                  {t.heroEyebrow}
                </p>

                {/* Exact 1:1 Bilingual Switcher */}
                <div
                  className="inline-flex items-center border border-[#B9B9B1] rounded-sm bg-white p-0.5 text-xs"
                  role="group"
                  aria-label="Language switcher"
                >
                  <button
                    type="button"
                    onClick={() => onChangeLang('en')}
                    className={`px-3 py-1.5 rounded-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      lang === 'en'
                        ? 'bg-[#0B493B] text-[#F7F5EF]'
                        : 'text-[#454F4B] hover:text-[#202724]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLang('ta')}
                    className={`px-3 py-1.5 rounded-xs font-tamil font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      lang === 'ta'
                        ? 'bg-[#0B493B] text-[#F7F5EF]'
                        : 'text-[#454F4B] hover:text-[#202724]'
                    }`}
                  >
                    தமிழ்
                  </button>
                </div>
              </div>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`font-display font-extrabold text-[#202724] tracking-tight leading-[1.1] ${
                  isTa ? 'font-tamil' : ''
                }`}
                style={{ fontSize: 'clamp(2.1rem, 3.85vw, 3.45rem)' }}
              >
                {t.heroH1}
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`mt-5 text-base sm:text-lg text-[#454F4B] leading-relaxed max-w-[60ch] ${
                  isTa ? 'font-tamil' : ''
                }`}
              >
                {t.heroSub}
              </motion.p>

              {/* Proof Strip — Unboxed typographic metadata */}
              <div className="mt-6 pt-5 border-t border-[#B9B9B1]/55 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-[#202724]">
                <span className="tabular-nums">{t.heroProof1}</span>
                <span className="text-[#C6A46A]" aria-hidden="true">·</span>
                <span className="tabular-nums">{t.heroProof2}</span>
                <span className="text-[#C6A46A]" aria-hidden="true">·</span>
                <span>{t.heroProof3}</span>
              </div>

              {/* Primary + Secondary CTAs */}
              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#F7F5EF] bg-[#0B493B] hover:bg-[#07352B] rounded-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap min-h-[52px] cursor-pointer shadow-sm"
                >
                  <span>{t.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
                </button>

                <a
                  href={BUSINESS.phoneHref}
                  onClick={() => trackEvent('click_call', { location: 'hero_secondary_cta' })}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#202724] bg-white hover:bg-[#EFECE3] border border-[#202724]/30 rounded-sm transition-colors whitespace-nowrap min-h-[52px]"
                >
                  <Phone className="w-4 h-4 text-[#0B493B]" />
                  <span>{t.heroSecondaryCta}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Luxury 3D Perspective Tilt Architectural Frame */}
            <div className="lg:col-span-5 flex flex-col">
              <Tilt3DCard intensity={4.5} className="h-full">
                <div className="relative w-full h-full min-h-[270px] sm:min-h-[350px] lg:min-h-[430px] rounded-sm overflow-hidden bg-[#202724] border border-[#C6A46A]/45 shadow-xl">
                  {!heroImgError ? (
                    <img
                      src={BUSINESS.heroImagePath}
                      alt="Illustrative modern commercial office and retail building architecture in South India"
                      loading="eager"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover hero-subtle-motion"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#0B493B] flex items-center justify-center p-8 text-center text-[#F7F5EF]">
                      <p className="font-display font-bold text-xl">{t.heroH1}</p>
                    </div>
                  )}

                  {/* Measured Contrast Overlay & Architectural Hairline Frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 border border-[#C6A46A]/35 rounded-xs"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#202724]/92 via-[#202724]/60 to-transparent px-5 py-4 text-[#F7F5EF]">
                    <p className="text-xs font-semibold text-[#C6A46A]">{t.heroVisualLabel}</p>
                    <p className="text-[11px] text-[#F7F5EF]/80 mt-0.5">{t.heroVisualCaption}</p>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </section>

      {/* 04.03 TRUST STATISTICS — Full-width 4-column Dark Authority Band */}
      <section aria-label="Experience and capability figures" className="bg-[#202724] text-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="border-t border-[#C6A46A]/50 pt-4">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#C6A46A]">
                <TrustStatNumber target={43} suffix="+" />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#F7F5EF]">{t.stat1Label}</p>
              <p className="mt-1 text-xs text-[#F7F5EF]/70 leading-relaxed">{t.stat1Desc}</p>
            </div>

            <div className="border-t border-[#C6A46A]/50 pt-4">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#C6A46A]">
                <TrustStatNumber target={179} suffix="+" />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#F7F5EF]">{t.stat2Label}</p>
              <p className="mt-1 text-xs text-[#F7F5EF]/70 leading-relaxed">{t.stat2Desc}</p>
            </div>

            <div className="border-t border-[#C6A46A]/50 pt-4">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#C6A46A]">
                <TrustStatNumber target={11} />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#F7F5EF]">{t.stat3Label}</p>
              <p className="mt-1 text-xs text-[#F7F5EF]/70 leading-relaxed">{t.stat3Desc}</p>
            </div>

            <div className="border-t border-[#C6A46A]/50 pt-4">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#C6A46A]">
                {t.stat4Title}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#F7F5EF]">{t.stat4Label}</p>
              <p className="mt-1 text-xs text-[#F7F5EF]/70 leading-relaxed">{t.stat4Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 04.04 CUSTOMER PROBLEM RECOGNITION */}
      <section className="py-16 sm:py-20 bg-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0B493B]">{t.probEyebrow}</p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
              {t.probH2}
            </h2>
            <p className="mt-3 text-base text-[#454F4B] leading-relaxed">{t.probSub}</p>
          </ArchitecturalReveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CUSTOMER_PROBLEMS.map((item, idx) => (
              <ArchitecturalReveal key={item.id} delay={idx * 0.04}>
                <Tilt3DCard intensity={3} className="h-full">
                  <a
                    href={`/${item.matchedServiceSlug}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/${item.matchedServiceSlug}/`);
                    }}
                    className="group h-full bg-white border border-[#B9B9B1]/70 hover:border-[#0B493B] rounded-sm p-6 flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-sm bg-[#F7F5EF] border border-[#B9B9B1]/50 flex items-center justify-center mb-4">
                        {getProblemIcon(item.id)}
                      </div>
                      <h3 className="text-lg font-bold text-[#202724] group-hover:text-[#0B493B] transition-colors">
                        {isTa ? item.problemTitleTa : item.problemTitle}
                      </h3>
                      <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                        {isTa ? item.plainDescriptionTa : item.plainDescription}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#B9B9B1]/40 flex items-center justify-between text-xs font-semibold text-[#0B493B]">
                      <span>
                        {t.matchedPrefix} {isTa ? item.matchedServiceNameTa : item.matchedServiceName}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                    </div>
                  </a>
                </Tilt3DCard>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04.05 11-SERVICE PORTFOLIO WITH INTERACTIVE CATEGORY FILTER */}
      <section id="services" className="py-16 sm:py-20 bg-[#EFECE3] border-y border-[#B9B9B1]/55">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0B493B]">{t.servEyebrow}</p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
                {t.servH2}
              </h2>
              <p className="mt-3 text-base text-[#454F4B] leading-relaxed">{t.servSub}</p>
            </div>

            <button
              type="button"
              onClick={() => onPreselectAndScroll({ serviceContext: 'Multiple Services' })}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B493B] hover:underline underline-offset-4 whitespace-nowrap self-start lg:self-auto cursor-pointer"
            >
              <span>{t.servMultiCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-sm border border-[#B9B9B1]/60 w-fit mb-8"
            role="group"
            aria-label="Filter services by discipline"
          >
            {SERVICE_FILTERS.map((cat) => {
              const active = activeServiceFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveServiceFilter(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xs transition-colors whitespace-nowrap cursor-pointer min-h-[38px] ${
                    active
                      ? 'bg-[#0B493B] text-[#F7F5EF]'
                      : 'text-[#202724] hover:bg-[#EFECE3]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <Tilt3DCard key={service.id} intensity={3.5} className="h-full">
                <article className="group h-full bg-white border border-[#B9B9B1]/70 hover:border-[#0B493B] rounded-sm overflow-hidden flex flex-col transition-colors">
                  <ServiceVisual service={service} className="w-full aspect-[4/3]" />
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#454F4B] mb-2">
                        <span className="font-semibold text-[#9E7D45] tabular-nums">
                          {service.index}. {isTa ? service.categoryTa : service.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#202724]">
                        {isTa ? service.tamilName : service.name}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#454F4B] leading-relaxed">
                        {isTa ? service.shortBenefitTa : service.shortBenefit}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#B9B9B1]/40 flex items-center justify-between gap-3">
                      <a
                        href={`/${service.slug}/`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/${service.slug}/`);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B493B] hover:text-[#07352B]"
                      >
                        <span>{t.viewService}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onPreselectAndScroll({ serviceContext: service.name })}
                        className="text-xs font-medium text-[#454F4B] hover:text-[#202724] underline underline-offset-4 cursor-pointer"
                      >
                        {t.enquireBtn}
                      </button>
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* 04.06 WHY CHOOSE V-WILL — Dark Luxury Authority Proof Band */}
      <section className="relative py-16 sm:py-20 bg-[#0B493B] text-[#F7F5EF] overflow-hidden">
        <ArchitecturalGridBackdrop dark />
        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <ArchitecturalReveal className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#C6A46A]">{t.whyEyebrow}</p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F7F5EF] tracking-tight">
                {t.whyH2}
              </h2>
              <p className="mt-5 text-base text-[#F7F5EF]/85 leading-relaxed">{t.whySub}</p>
              <div className="mt-7 pt-6 border-t border-white/15">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#202724] bg-[#C6A46A] hover:bg-[#d4b680] rounded-sm transition-colors cursor-pointer min-h-[46px]"
                >
                  <span>{t.whyCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </ArchitecturalReveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
                <ArchitecturalReveal key={pillar.index} delay={idx * 0.05}>
                  <div className="h-full bg-[#07352B] border border-[#C6A46A]/25 rounded-sm p-6">
                    <span className="text-xs font-bold text-[#C6A46A] tabular-nums">
                      {pillar.index}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#F7F5EF]">
                      {isTa ? pillar.titleTa : pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#F7F5EF]/80 leading-relaxed">
                      {isTa ? pillar.descriptionTa : pillar.description}
                    </p>
                  </div>
                </ArchitecturalReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04.07 PROJECT PORTFOLIO */}
      <section id="projects" className="py-16 sm:py-20 bg-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0B493B]">{t.projEyebrow}</p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
                {t.projH2}
              </h2>
              <p className="mt-3 text-base text-[#454F4B] leading-relaxed">{t.projSub}</p>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 bg-[#EFECE3] p-1 rounded-sm border border-[#B9B9B1]/60"
              role="group"
              aria-label="Filter project scopes by category"
            >
              {PORTFOLIO_FILTERS.map((cat) => {
                const active = activePortfolioFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActivePortfolioFilter(cat)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xs transition-colors whitespace-nowrap cursor-pointer min-h-[38px] ${
                      active
                        ? 'bg-[#0B493B] text-[#F7F5EF]'
                        : 'text-[#202724] hover:bg-white/70'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <Tilt3DCard key={project.slug} intensity={3.5} className="h-full">
                <article className="group h-full bg-white border border-[#B9B9B1]/70 hover:border-[#0B493B] rounded-sm overflow-hidden flex flex-col transition-colors">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#202724]">
                    <img
                      src={project.imagePath}
                      alt={project.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/75 to-transparent px-4 py-2.5 text-[11px] text-[#F7F5EF]/90">
                      {t.projCaption}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#454F4B]">
                        <span className="font-semibold text-[#0B493B]">
                          {isTa ? project.categoryTa : project.category}
                        </span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{isTa ? project.regionTa : project.region}</span>
                      </p>
                      <h3 className="mt-2 text-lg font-bold text-[#202724]">
                        {isTa ? project.titleTa : project.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                        {isTa ? project.scopeSummaryTa : project.scopeSummary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#B9B9B1]/40 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          trackEvent('view_project', { project_slug: project.slug });
                          setSelectedProject(project);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B493B] hover:text-[#07352B] cursor-pointer"
                      >
                        <span>{t.projAction}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#B9B9B1]/50 pt-6 text-sm text-[#454F4B]">
            <p>{t.projDisclaimer}</p>
            <a
              href="/projects/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects/');
              }}
              className="font-semibold text-[#0B493B] hover:underline underline-offset-4 whitespace-nowrap"
            >
              {t.projMoreLink}
            </a>
          </div>
        </div>
      </section>

      {/* 04.08 HOW IT WORKS */}
      <section className="py-16 sm:py-20 bg-[#EFECE3] border-y border-[#B9B9B1]/55">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0B493B]">{t.procEyebrow}</p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
              {t.procH2}
            </h2>
            <p className="mt-3 text-base text-[#454F4B] leading-relaxed">{t.procSub}</p>
          </ArchitecturalReveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item, idx) => (
              <ArchitecturalReveal key={item.step} delay={idx * 0.05}>
                <div className="h-full bg-white border border-[#B9B9B1]/70 rounded-sm p-6 flex flex-col justify-between">
                  <div>
                    <span className="font-display text-2xl font-extrabold text-[#C6A46A] tabular-nums">
                      {item.step}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-[#202724]">
                      {isTa ? item.titleTa : item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                      {isTa ? item.descriptionTa : item.description}
                    </p>
                  </div>
                </div>
              </ArchitecturalReveal>
            ))}
          </div>

          <p className="mt-6 text-xs sm:text-sm text-[#454F4B] bg-white border border-[#B9B9B1]/60 rounded-sm px-5 py-4">
            <strong className="text-[#202724]">{t.procNoteLabel}</strong> {t.procNoteText}
          </p>
        </div>
      </section>

      {/* 04.09 LEADERSHIP & 3D BRAND EMBLEM SHOWCASE */}
      <section className="py-16 sm:py-20 bg-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#0B493B]">{t.leadEyebrow}</p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
                {t.leadH2}
              </h2>
              <p className="mt-3 text-base text-[#454F4B] leading-relaxed max-w-2xl">{t.leadSub}</p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {LEADERSHIP.map((leader) => (
                  <div
                    key={leader.name}
                    className="bg-white border border-[#B9B9B1]/70 rounded-sm p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-4 pb-4 border-b border-[#B9B9B1]/45">
                        <div
                          className="w-16 h-16 rounded-sm bg-[#202724] border border-[#C6A46A]/50 flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <span className="font-display text-xl font-extrabold text-[#C6A46A] tracking-wider">
                            {leader.initials}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-[#202724]">{leader.name}</h3>
                          <p className="text-sm font-semibold text-[#0B493B]">
                            {isTa ? leader.roleTa : leader.role}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 text-sm text-[#454F4B] leading-relaxed">
                        {isTa ? leader.focusTa : leader.focus}
                      </p>
                    </div>
                    <p className="mt-4 pt-3 border-t border-[#B9B9B1]/35 text-[11px] text-[#454F4B]/80">
                      {leader.photoStatus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3D Interactive Brand Logo Showcase */}
            <div className="lg:col-span-5">
              <Tilt3DCard intensity={5}>
                <div className="bg-[#202724] text-[#F7F5EF] rounded-sm p-6 sm:p-8 border border-[#C6A46A]/35 shadow-xl">
                  <p className="text-xs font-semibold text-[#C6A46A]">{t.emblemEyebrow}</p>
                  <h3 className="mt-1.5 text-xl font-bold text-[#F7F5EF]">{t.emblemH3}</h3>
                  <div className="mt-5 rounded-sm bg-black border border-white/10 p-5 flex items-center justify-center">
                    <img
                      src={BUSINESS.logoOriginalPath}
                      alt="Official V-Will Engineering VW upward arrow monogram logo"
                      className="max-h-36 w-auto object-contain"
                    />
                  </div>
                  <dl className="mt-5 space-y-3 text-xs text-[#F7F5EF]/85">
                    <div className="flex items-start justify-between gap-4 border-t border-white/10 pt-3">
                      <dt className="font-semibold text-[#C6A46A] shrink-0">
                        {isTa ? 'வலுவான V (நீல நிறம்)' : 'Structural V (Steel Blue)'}
                      </dt>
                      <dd className="text-right text-[#F7F5EF]/80">
                        {isTa
                          ? 'பொறியியல் துல்லியம் மற்றும் வலுவான அடித்தளம்.'
                          : 'Civil precision, engineering clarity and strong foundations.'}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-t border-white/10 pt-3">
                      <dt className="font-semibold text-[#C6A46A] shrink-0">
                        {isTa ? 'இணைந்த W (தங்க நிறம்)' : 'Connected W (Warm Gold)'}
                      </dt>
                      <dd className="text-right text-[#F7F5EF]/80">
                        {isTa
                          ? '11 சேவைப் பிரிவுகளிலும் தடையற்ற ஒருங்கிணைப்பு.'
                          : 'Multi-service continuity across 11 commercial engineering trades.'}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-t border-white/10 pt-3">
                      <dt className="font-semibold text-[#C6A46A] shrink-0">
                        {isTa ? 'மேல்நோக்கிய அம்பு' : 'Rising Growth Arrow'}
                      </dt>
                      <dd className="text-right text-[#F7F5EF]/80">
                        {isTa
                          ? 'நீடித்த வணிக சொத்து மதிப்பு மற்றும் முன்னேற்றம்.'
                          : 'Forward progress and long-term commercial asset value.'}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-5 pt-4 border-t border-white/15">
                    <a
                      href="/about-us/"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/about-us/');
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6A46A] hover:underline underline-offset-4"
                    >
                      <span>{t.emblemProfileLink}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </section>

      {/* 04.10 SOUTH INDIA COVERAGE */}
      <section id="locations" className="py-16 sm:py-20 bg-[#EFECE3] border-y border-[#B9B9B1]/55">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#0B493B]">{t.locEyebrow}</p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
              {t.locH2}
            </h2>
            <p className="mt-3 text-base text-[#454F4B] leading-relaxed">{t.locSub}</p>
          </ArchitecturalReveal>

          <SouthIndiaCoverage
            lang={lang}
            onSelectCity={(city) => onPreselectAndScroll({ city })}
          />
        </div>
      </section>

      {/* 04.11 URGENCY / ACTION SECTION */}
      <section className="py-14 sm:py-16 bg-[#0B493B] text-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F7F5EF] tracking-tight">
              {t.urgH2}
            </h2>
            <p className="mt-2.5 text-base text-[#F7F5EF]/85 leading-relaxed">{t.urgSub}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              type="button"
              onClick={scrollToForm}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#202724] bg-[#C6A46A] hover:bg-[#d4b680] rounded-sm transition-colors whitespace-nowrap min-h-[48px] cursor-pointer"
            >
              <span>{t.heroPrimaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 04.12 CLIENT REFERENCES & VERIFICATION */}
      <section className="py-16 sm:py-20 bg-[#F7F5EF] border-b border-[#B9B9B1]/45">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#0B493B]">{t.refEyebrow}</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#202724] tracking-tight">
                {t.refH2}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#454F4B] leading-relaxed">{t.refSub}</p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white border border-[#B9B9B1]/70 rounded-sm p-5">
                <ShieldCheck className="w-5 h-5 text-[#0B493B]" />
                <h3 className="mt-3 text-base font-bold text-[#202724]">
                  {isTa ? 'ஒற்றைக் குழு ஒருங்கிணைப்பு' : 'Single-Team Coordination'}
                </h3>
                <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                  {isTa
                    ? 'சிவில், வாட்டர்ப்ரூஃபிங், தரை மற்றும் உள் வடிவமைப்பு அனைத்தும் ஒரே மேற்பார்வையாளரின் கீழ்.'
                    : 'Clients value handling civil repairs, waterproofing, flooring and interiors through one accountable supervisor.'}
                </p>
              </div>
              <div className="bg-white border border-[#B9B9B1]/70 rounded-sm p-5">
                <ShieldCheck className="w-5 h-5 text-[#0B493B]" />
                <h3 className="mt-3 text-base font-bold text-[#202724]">
                  {isTa ? 'ஆய்வுக்குப் பிந்தைய மதிப்பீடு' : 'Scope-First Estimates'}
                </h3>
                <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                  {isTa
                    ? 'பின்னர் கூடுதல் செலவு வராத வகையில் வரைபடம் மற்றும் நேரடி நிலைமைக்கு ஏற்ப தெளிவான மதிப்பீடு.'
                    : 'Estimates are prepared after understanding drawings or ground conditions rather than quoting low and adding surprises later.'}
                </p>
              </div>
              <div className="bg-white border border-[#B9B9B1]/70 rounded-sm p-5">
                <ShieldCheck className="w-5 h-5 text-[#0B493B]" />
                <h3 className="mt-3 text-base font-bold text-[#202724]">
                  {isTa ? '179+ திட்ட அனுபவம்' : '179+ Project Track Record'}
                </h3>
                <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                  {isTa
                    ? 'உங்கள் துறை மற்றும் நகரத்திற்குப் பொருத்தமான முந்தைய திட்டத் தகவல்களை ஆலோசனையில் கேட்கலாம்.'
                    : 'Ask our team for sector-relevant site walkthroughs and approved client references during your consultation call.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04.13 FAQ / ANSWER CENTRE */}
      <section id="faqs" className="py-16 sm:py-20 bg-[#EFECE3] border-b border-[#B9B9B1]/55">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#0B493B]">{t.faqEyebrow}</p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
              {t.faqH2}
            </h2>
          </div>

          <div className="divide-y divide-[#B9B9B1]/70 border-y border-[#B9B9B1]/70 bg-white rounded-sm">
            {HOMEPAGE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.q} className="px-5 sm:px-6">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left font-display font-bold text-base sm:text-lg text-[#202724] hover:text-[#0B493B] cursor-pointer"
                    >
                      <span>{isTa ? faq.qTa : faq.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#0B493B] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-base text-[#454F4B] leading-relaxed">
                      {isTa ? faq.aTa : faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04.14 MASTER CONTACT FORM CONVERSION SECTION */}
      <section id="enquiry-form" className="py-16 sm:py-20 bg-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#0B493B]">{t.ctaEyebrow}</p>
                <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
                  {t.ctaH2}
                </h2>
                <p className="mt-3 text-base text-[#454F4B] leading-relaxed">{t.ctaSub}</p>
              </div>

              <div className="bg-[#EFECE3] border border-[#B9B9B1]/70 rounded-sm p-6 space-y-4">
                <h3 className="text-base font-bold text-[#202724]">{t.directBoxTitle}</h3>
                <div className="space-y-3 text-sm">
                  <a
                    href={BUSINESS.phoneHref}
                    onClick={() => trackEvent('click_call', { location: 'enquiry_sidebar' })}
                    className="flex items-center gap-3 text-[#202724] hover:text-[#0B493B] font-semibold"
                  >
                    <Phone className="w-4 h-4 text-[#0B493B] shrink-0" />
                    <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
                  </a>
                  <a
                    href={BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('click_whatsapp', { location: 'enquiry_sidebar' })}
                    className="flex items-center gap-3 text-[#202724] hover:text-[#0B493B] font-semibold"
                  >
                    <MessageCircle className="w-4 h-4 text-[#0B493B] shrink-0" />
                    <span>{t.directBoxWa}</span>
                  </a>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="flex items-center gap-3 text-[#454F4B] hover:text-[#0B493B]"
                  >
                    <Mail className="w-4 h-4 text-[#0B493B] shrink-0" />
                    <span>{BUSINESS.email}</span>
                  </a>
                </div>
                <p className="text-xs text-[#454F4B] pt-3 border-t border-[#B9B9B1]/50 leading-relaxed">
                  {t.directBoxNote}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                defaultCity={preselectedCity}
                defaultServiceContext={preselectedServiceContext}
                sourcePage="/"
                lang={lang}
                onNavigatePrivacy={() => onNavigate('/privacy-policy/')}
              />
            </div>
          </div>
        </div>
      </section>

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestEstimate={(serviceSlug) => {
          const matched = SERVICES.find((s) => s.slug === serviceSlug);
          onPreselectAndScroll({ serviceContext: matched?.name || '' });
        }}
      />
    </main>
  );
}
