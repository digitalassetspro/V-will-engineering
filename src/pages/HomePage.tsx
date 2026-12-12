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
import {
  BUSINESS,
  CUSTOMER_PROBLEMS,
  HOMEPAGE_FAQS,
  LEADERSHIP,
  PROCESS_STEPS,
  PROJECT_PORTFOLIO,
  SERVICES,
  TAMIL_SUPPORT_COPY,
  WHY_CHOOSE_PILLARS,
  type ProjectCaseStudy,
} from '../data/siteData';
import { ServiceVisual } from '../components/ServiceVisual';
import { TrustStatNumber } from '../components/TrustStatNumber';
import { TamilNaduCoverage } from '../components/TamilNaduCoverage';
import { EnquiryForm } from '../components/EnquiryForm';
import { ProjectLightbox } from '../components/ProjectLightbox';
import { trackEvent } from '../lib/analytics';

interface HomePageProps {
  onNavigate: (path: string, sectionId?: string) => void;
  preselectedService: string;
  preselectedDistrict: string;
  onPreselectAndScroll: (opts: { service?: string; district?: string }) => void;
}

const PORTFOLIO_FILTERS: Array<'All' | ProjectCaseStudy['category']> = [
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
  onNavigate,
  preselectedService,
  preselectedDistrict,
  onPreselectAndScroll,
}: HomePageProps) {
  const [showTamilHelper, setShowTamilHelper] = useState(false);
  const [activePortfolioFilter, setActivePortfolioFilter] =
    useState<'All' | ProjectCaseStudy['category']>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgError, setHeroImgError] = useState(false);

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
      {/* 04.02 HERO / FIRST SCREEN */}
      <section className="bg-[#F7F5EF] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 border-b border-[#B9B9B1]/45">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Text Column — Always first on mobile so Headline + Primary CTA stay above the fold */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <p className="text-xs sm:text-sm font-semibold text-[#0B493B] tracking-wide">
                  43+ Years of Combined Engineering Experience
                </p>
                <div className="inline-flex items-center border border-[#B9B9B1] rounded-sm bg-white p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setShowTamilHelper(false)}
                    className={`px-2.5 py-1 rounded-xs font-medium transition-colors cursor-pointer ${
                      !showTamilHelper ? 'bg-[#0B493B] text-[#F7F5EF]' : 'text-[#454F4B] hover:text-[#202724]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTamilHelper(true)}
                    className={`px-2.5 py-1 rounded-xs font-tamil font-medium transition-colors cursor-pointer ${
                      showTamilHelper ? 'bg-[#0B493B] text-[#F7F5EF]' : 'text-[#454F4B] hover:text-[#202724]'
                    }`}
                  >
                    தமிழ் உதவி
                  </button>
                </div>
              </div>

              <h1
                className="font-display font-extrabold text-[#202724] tracking-tight leading-[1.12]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.35rem)' }}
              >
                Commercial Building Construction &amp; Engineering Works – One Trusted Team.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#454F4B] leading-relaxed max-w-[60ch]">
                Construction, renovation, waterproofing, epoxy coating and specialist engineering services across Tamil Nadu.
              </p>

              {showTamilHelper && (
                <p className="font-tamil mt-3.5 text-sm sm:text-base text-[#0B493B] bg-[#EFECE3] border border-[#0B493B]/20 px-4 py-3 rounded-sm leading-relaxed max-w-[60ch]">
                  {TAMIL_SUPPORT_COPY.heroSub}
                </p>
              )}

              {/* Proof Strip — Unboxed typographic metadata per Zero-Pill Discipline */}
              <div className="mt-6 pt-5 border-t border-[#B9B9B1]/55 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-[#202724]">
                <span className="tabular-nums">179+ Completed Projects</span>
                <span className="text-[#C6A46A]" aria-hidden="true">·</span>
                <span className="tabular-nums">11 Service Categories</span>
                <span className="text-[#C6A46A]" aria-hidden="true">·</span>
                <span>Experienced Engineering Team</span>
              </div>

              {/* Primary + Secondary CTAs */}
              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#F7F5EF] bg-[#0B493B] hover:bg-[#07352B] rounded-sm transition-colors whitespace-nowrap min-h-[50px] cursor-pointer"
                >
                  <span>Get Your Project Estimate</span>
                  <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
                </button>

                <a
                  href={BUSINESS.phoneHref}
                  onClick={() => trackEvent('click_call', { location: 'hero_secondary_cta' })}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#202724] bg-white hover:bg-[#EFECE3] border border-[#202724]/30 rounded-sm transition-colors whitespace-nowrap min-h-[50px]"
                >
                  <Phone className="w-4 h-4 text-[#0B493B]" />
                  <span>Talk to Our Team</span>
                </a>
              </div>
            </div>

            {/* Right Architectural Visual Column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative w-full h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-sm overflow-hidden bg-[#202724] border border-[#B9B9B1]/60">
                {!heroImgError ? (
                  <img
                    src={BUSINESS.heroImagePath}
                    alt="Illustrative modern commercial office and retail building architecture in Chennai Tamil Nadu daylight"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover hero-subtle-motion"
                  />
                ) : (
                  <div className="w-full h-full bg-[#0B493B] flex items-center justify-center p-8 text-center text-[#F7F5EF]">
                    <p className="font-display font-bold text-xl">
                      Commercial Construction &amp; Engineering Works Across Tamil Nadu
                    </p>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#202724]/90 via-[#202724]/55 to-transparent px-5 py-4 text-[#F7F5EF]">
                  <p className="text-xs font-medium text-[#C6A46A]">
                    Commercial &amp; Industrial Civil Engineering · Tamil Nadu
                  </p>
                  <p className="text-[11px] text-[#F7F5EF]/80 mt-0.5">
                    Illustrative commercial architecture visual · Actual V-Will site photography slot
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04.03 TRUST STATISTICS — Full-width 4-column band directly below hero split */}
      <section aria-label="Experience and capability figures" className="bg-[#202724] text-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="border-t border-[#C6A46A]/50 pt-4">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#C6A46A]">
                <TrustStatNumber target={43} suffix="+" />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#F7F5EF]">
                Years Combined Experience
              </p>
              <p className="mt-1 text-xs text-[#F7F5EF]/70 leading-relaxed">
                Combined hands-on engineering experience across leadership &amp; technical teams.
              </p>
            </div>

            <div className="border-t border-[#C6A46A]/50 pt-4">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#C6A46A]">
                <TrustStatNumber target={179} suffix="+" />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#F7F5EF]">
                Completed Projects
              </p>
              <p className="mt-1 text-xs text-[#F7F5EF]/70 leading-relaxed">
                Commercial buildings, factories, warehouses and specialist civil works.
              </p>
            </div>

            <div className="border-t border-[#C6A46A]/50 pt-4">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#C6A46A]">
                <TrustStatNumber target={11} />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#F7F5EF]">
                Service Categories
              </p>
              <p className="mt-1 text-xs text-[#F7F5EF]/70 leading-relaxed">
                From new commercial construction to waterproofing, epoxy and pavers.
              </p>
            </div>

            <div className="border-t border-[#C6A46A]/50 pt-4">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#C6A46A]">
                Tamil Nadu
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#F7F5EF]">
                Statewide Coverage
              </p>
              <p className="mt-1 text-xs text-[#F7F5EF]/70 leading-relaxed">
                Chennai head office serving major corridors subject to project scope.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 04.04 CUSTOMER PROBLEM RECOGNITION */}
      <section className="py-16 sm:py-20 bg-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0B493B]">
              Start With Your Building Requirement
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
              Facing Problems in Your Commercial Building?
            </h2>
            <p className="mt-3 text-base text-[#454F4B] leading-relaxed">
              Planning a new building, renovating an existing property, dealing with leakage or upgrading your factory floor? Tell us what work you need. Our team can discuss the suitable next step.
            </p>
            {showTamilHelper && (
              <p className="font-tamil mt-3 text-sm text-[#0B493B] leading-relaxed">
                {TAMIL_SUPPORT_COPY.problemNote}
              </p>
            )}
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CUSTOMER_PROBLEMS.map((item) => (
              <a
                key={item.id}
                href={`/${item.matchedServiceSlug}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/${item.matchedServiceSlug}/`);
                }}
                className="group bg-white border border-[#B9B9B1]/70 hover:border-[#0B493B] rounded-sm p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="w-10 h-10 rounded-sm bg-[#F7F5EF] border border-[#B9B9B1]/50 flex items-center justify-center mb-4">
                    {getProblemIcon(item.id)}
                  </div>
                  <h3 className="text-lg font-bold text-[#202724] group-hover:text-[#0B493B] transition-colors">
                    {item.problemTitle}
                  </h3>
                  <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                    {item.plainDescription}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#B9B9B1]/40 flex items-center justify-between text-xs font-semibold text-[#0B493B]">
                  <span>Matched Service: {item.matchedServiceName}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 04.05 11-SERVICE PORTFOLIO */}
      <section id="services" className="py-16 sm:py-20 bg-[#EFECE3] border-y border-[#B9B9B1]/55">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0B493B]">
                11 Specialist Service Categories
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
                What Work Do You Need? We Have the Right Engineering Service.
              </h2>
              <p className="mt-3 text-base text-[#454F4B] leading-relaxed">
                Select any service below to see typical applications, execution scope, cost factors and common questions—or coordinate multiple services with one team.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onPreselectAndScroll({ service: 'Multiple Services' })}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B493B] hover:underline underline-offset-4 whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              <span>Need Multiple Services? Discuss Combined Scope</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group bg-white border border-[#B9B9B1]/70 hover:border-[#0B493B] rounded-sm overflow-hidden flex flex-col transition-colors"
              >
                <ServiceVisual service={service} className="w-full aspect-[4/3]" />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#454F4B] mb-2">
                      <span className="font-semibold text-[#9E7D45] tabular-nums">
                        {service.index}. {service.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#202724]">
                      {service.name}
                    </h3>
                    {showTamilHelper && (
                      <p className="font-tamil text-xs text-[#0B493B] mt-1">
                        {service.tamilName}
                      </p>
                    )}
                    <p className="mt-2.5 text-sm text-[#454F4B] leading-relaxed">
                      {service.shortBenefit}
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
                      <span>View Service</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onPreselectAndScroll({ service: service.name })}
                      className="text-xs font-medium text-[#454F4B] hover:text-[#202724] underline underline-offset-4 cursor-pointer"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04.06 WHY CHOOSE V-WILL — Dark Authority Proof Band */}
      <section className="py-16 sm:py-20 bg-[#0B493B] text-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#C6A46A]">
                Contractor Selection Criteria
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F7F5EF] tracking-tight">
                Before You Choose a Contractor, Check These 4 Things.
              </h2>
              <p className="mt-5 text-base text-[#F7F5EF]/85 leading-relaxed">
                Your commercial property is a valuable investment. Check experience, capability and work quality before choosing a contractor.
              </p>
              <div className="mt-7 pt-6 border-t border-white/15">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#202724] bg-[#C6A46A] hover:bg-[#d4b680] rounded-sm transition-colors cursor-pointer min-h-[46px]"
                >
                  <span>Discuss Your Scope With Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="bg-[#07352B] border border-white/15 rounded-sm p-6"
                >
                  <span className="text-xs font-bold text-[#C6A46A] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#F7F5EF]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#F7F5EF]/80 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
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
              <p className="text-xs font-semibold text-[#0B493B]">
                Scope &amp; Execution Evidence
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
                See the Work. Understand the Experience.
              </h2>
              <p className="mt-3 text-base text-[#454F4B] leading-relaxed">
                Explore representative commercial engineering scopes across Tamil Nadu. Click any card to review the engineering challenge, scope checklist and execution approach.
              </p>
            </div>

            {/* Interactive Filter Buttons */}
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
              <article
                key={project.slug}
                className="group bg-white border border-[#B9B9B1]/70 hover:border-[#0B493B] rounded-sm overflow-hidden flex flex-col transition-colors"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#202724]">
                  <img
                    src={project.imagePath}
                    alt={project.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/75 to-transparent px-4 py-2.5 text-[11px] text-[#F7F5EF]/90">
                    Illustrative Scope Visual · Real Site Photos Shared in Consultation
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#454F4B]">
                      <span className="font-semibold text-[#0B493B]">{project.category}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{project.region}</span>
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-[#202724]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                      {project.scopeSummary}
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
                      <span>View Case Scope</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#B9B9B1]/50 pt-6 text-sm text-[#454F4B]">
            <p>
              To protect client confidentiality, verified client-approved project photos from our 179+ completed works are presented during project consultations.
            </p>
            <a
              href="/projects/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects/');
              }}
              className="font-semibold text-[#0B493B] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Open Full Portfolio Page →
            </a>
          </div>
        </div>
      </section>

      {/* 04.08 HOW IT WORKS */}
      <section className="py-16 sm:py-20 bg-[#EFECE3] border-y border-[#B9B9B1]/55">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0B493B]">
              Clear Next Steps After You Contact Us
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
              Getting Your Project Started Is Simple.
            </h2>
            <p className="mt-3 text-base text-[#454F4B] leading-relaxed">
              No confusion, no guesswork quotes. Here is how our engineering team handles every genuine enquiry.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#B9B9B1]/70 rounded-sm p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-2xl font-extrabold text-[#C6A46A] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#202724]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs sm:text-sm text-[#454F4B] bg-white border border-[#B9B9B1]/60 rounded-sm px-5 py-4">
            <strong className="text-[#202724]">Honest scheduling note:</strong> Site assessment timing, final quotation, start date and execution schedule depend on actual project scope, site readiness, location and current team capacity.
          </p>
        </div>
      </section>

      {/* 04.09 LEADERSHIP & BRAND IDENTITY */}
      <section className="py-16 sm:py-20 bg-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#0B493B]">
                Accountable Leadership
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
                Experienced Leadership Behind Every Project.
              </h2>
              <p className="mt-3 text-base text-[#454F4B] leading-relaxed max-w-2xl">
                {BUSINESS.legalName} is guided by hands-on leadership committed to practical engineering decisions, transparent scope discussions and dependable site execution.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {LEADERSHIP.map((leader) => (
                  <div
                    key={leader.name}
                    className="bg-white border border-[#B9B9B1]/70 rounded-sm p-6 flex flex-col justify-between"
                  >
                    <div>
                      {/* Dignified Architectural Monogram Frame — strictly obeys PDF rule against generated fake leader portraits */}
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
                          <p className="text-sm font-semibold text-[#0B493B]">{leader.role}</p>
                        </div>
                      </div>
                      <p className="mt-4 text-sm text-[#454F4B] leading-relaxed">
                        {leader.focus}
                      </p>
                    </div>
                    <p className="mt-4 pt-3 border-t border-[#B9B9B1]/35 text-[11px] text-[#454F4B]/80">
                      {leader.photoStatus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Analyzed Brand Logo Showcase */}
            <div className="lg:col-span-5 bg-[#202724] text-[#F7F5EF] rounded-sm p-6 sm:p-8 border border-[#B9B9B1]/30">
              <p className="text-xs font-semibold text-[#C6A46A]">
                V-Will Brand Mark Architecture
              </p>
              <h3 className="mt-1.5 text-xl font-bold text-[#F7F5EF]">
                Our Official Engineering Emblem
              </h3>
              <div className="mt-5 rounded-sm bg-black border border-white/10 p-5 flex items-center justify-center">
                <img
                  src={BUSINESS.logoOriginalPath}
                  alt="Official V-Will Engineering VW upward arrow monogram logo"
                  className="max-h-36 w-auto object-contain"
                />
              </div>
              <dl className="mt-5 space-y-3 text-xs text-[#F7F5EF]/85">
                <div className="flex items-start justify-between gap-4 border-t border-white/10 pt-3">
                  <dt className="font-semibold text-[#C6A46A] shrink-0">Structural V (Steel Blue)</dt>
                  <dd className="text-right text-[#F7F5EF]/80">Civil precision, engineering clarity and strong foundations.</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-t border-white/10 pt-3">
                  <dt className="font-semibold text-[#C6A46A] shrink-0">Connected W (Warm Gold)</dt>
                  <dd className="text-right text-[#F7F5EF]/80">Multi-service continuity across 11 commercial engineering trades.</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-t border-white/10 pt-3">
                  <dt className="font-semibold text-[#C6A46A] shrink-0">Rising Growth Arrow</dt>
                  <dd className="text-right text-[#F7F5EF]/80">Forward progress and long-term commercial asset value.</dd>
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
                  <span>Read Full Company Profile &amp; Standards</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04.10 TAMIL NADU COVERAGE */}
      <section id="locations" className="py-16 sm:py-20 bg-[#EFECE3] border-y border-[#B9B9B1]/55">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#0B493B]">
              Serviceable Regions
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
              Commercial Engineering Services Across Tamil Nadu.
            </h2>
            <p className="mt-3 text-base text-[#454F4B] leading-relaxed">
              From our Chennai base, we execute commercial and industrial works across key Tamil Nadu business corridors. Select your region below or share your exact town in the enquiry form.
            </p>
          </div>

          <TamilNaduCoverage
            onSelectDistrict={(district) => onPreselectAndScroll({ district })}
          />
        </div>
      </section>

      {/* 04.11 URGENCY / ACTION SECTION — Genuine Planning-Driven Urgency */}
      <section className="py-14 sm:py-16 bg-[#0B493B] text-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F7F5EF] tracking-tight">
              Don&apos;t Let Pending Building Work Become a Bigger Problem.
            </h2>
            <p className="mt-2.5 text-base text-[#F7F5EF]/85 leading-relaxed">
              Planning a new project or facing an existing building issue? Discuss the scope early so you can understand the next steps, material lead times and realistic schedule.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              type="button"
              onClick={scrollToForm}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#202724] bg-[#C6A46A] hover:bg-[#d4b680] rounded-sm transition-colors whitespace-nowrap min-h-[48px] cursor-pointer"
            >
              <span>Request Your Project Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 04.12 CLIENT REFERENCES & VERIFICATION (Honest, Zero Fabricated Reviews) */}
      <section className="py-16 sm:py-20 bg-[#F7F5EF] border-b border-[#B9B9B1]/45">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#0B493B]">
                Verified Client Feedback Policy
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#202724] tracking-tight">
                Direct References From Real Commercial Work—Never Invented Reviews.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#454F4B] leading-relaxed">
                We publish named client testimonials only after formal written client approval. During project discussions, our team shares relevant completed project references matching your building type and Tamil Nadu district.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white border border-[#B9B9B1]/70 rounded-sm p-5">
                <ShieldCheck className="w-5 h-5 text-[#0B493B]" />
                <h3 className="mt-3 text-base font-bold text-[#202724]">
                  Single-Team Coordination
                </h3>
                <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                  Clients value handling civil repairs, waterproofing, flooring and interiors through one accountable supervisor.
                </p>
              </div>
              <div className="bg-white border border-[#B9B9B1]/70 rounded-sm p-5">
                <ShieldCheck className="w-5 h-5 text-[#0B493B]" />
                <h3 className="mt-3 text-base font-bold text-[#202724]">
                  Scope-First Estimates
                </h3>
                <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                  Estimates are prepared after understanding drawings or ground conditions rather than quoting low and adding surprises later.
                </p>
              </div>
              <div className="bg-white border border-[#B9B9B1]/70 rounded-sm p-5">
                <ShieldCheck className="w-5 h-5 text-[#0B493B]" />
                <h3 className="mt-3 text-base font-bold text-[#202724]">
                  179+ Project Track Record
                </h3>
                <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                  Ask our team for sector-relevant site walkthroughs and approved client references during your consultation call.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04.13 FAQ / ANSWER CENTRE (AEO / GEO Direct-Answer Format) */}
      <section id="faqs" className="py-16 sm:py-20 bg-[#EFECE3] border-b border-[#B9B9B1]/55">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#0B493B]">
              Common Project Questions
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
              Clear Answers Before You Enquire.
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
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#0B493B] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-base text-[#454F4B] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04.14 FINAL CTA / PROGRESSIVE ENQUIRY FORM */}
      <section id="enquiry-form" className="py-16 sm:py-20 bg-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Direct Contact & Trust Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#0B493B]">
                  Let&apos;s Discuss Your Project
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#202724] tracking-tight">
                  Your Project Starts with a Clear Discussion.
                </h2>
                <p className="mt-3 text-base text-[#454F4B] leading-relaxed">
                  Share your service requirement and project location. Let&apos;s understand the scope and discuss the next step.
                </p>
              </div>

              <div className="bg-[#EFECE3] border border-[#B9B9B1]/70 rounded-sm p-6 space-y-4">
                <h3 className="text-base font-bold text-[#202724]">
                  Prefer Calling or WhatsApp Directly?
                </h3>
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
                    <span>Message on WhatsApp</span>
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
                  Office: Chennai, Tamil Nadu. Commercial and industrial enquiries welcome from owners, directors, facility managers, developers and architects.
                </p>
              </div>
            </div>

            {/* Right Progressive 2-Step Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm
                defaultService={preselectedService}
                defaultDistrict={preselectedDistrict}
                sourcePage="/"
                showTamilHelper={showTamilHelper}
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
          onPreselectAndScroll({ service: matched?.name || '' });
        }}
      />
    </main>
  );
}
