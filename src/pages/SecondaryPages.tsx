import React, { useState } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  BUSINESS,
  LEADERSHIP,
  PROJECT_PORTFOLIO,
  SERVICES,
  UI_COPY,
  WHY_CHOOSE_PILLARS,
  type Lang,
  type ProjectCaseStudy,
} from '../data/siteData';
import { VWillLogo } from '../components/VWillLogo';
import { SouthIndiaCoverage } from '../components/SouthIndiaCoverage';
import { EnquiryForm } from '../components/EnquiryForm';
import { ProjectLightbox } from '../components/ProjectLightbox';
import { Tilt3DCard } from '../components/LuxuryMotion';
import { trackEvent } from '../lib/analytics';

interface PageNavProps {
  lang: Lang;
  onNavigate: (path: string, sectionId?: string) => void;
  onPreselectAndScroll?: (opts: { serviceContext?: string; city?: string }) => void;
}

export function AboutPage({ lang, onNavigate }: PageNavProps) {
  const isTa = lang === 'ta';
  const t = UI_COPY[lang];

  return (
    <main>
      <section className="bg-[#F7F5EF] pt-8 pb-16 border-b border-[#B9B9B1]/50">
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
            <span className="text-[#202724] font-semibold">{t.navAbout}</span>
          </nav>

          <p className="text-xs font-semibold text-[#0B493B]">{BUSINESS.legalName}</p>
          <h1
            className="mt-2 font-display font-extrabold text-[#202724] tracking-tight max-w-3xl leading-[1.12]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
          >
            {isTa ? BUSINESS.taglineTa : BUSINESS.tagline}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#454F4B] leading-relaxed max-w-3xl">
            {isTa
              ? `சென்னையைத் தலைமையிடமாகக் கொண்டு செயல்படும் ${BUSINESS.legalName}, தென்னிந்தியா முழுவதும் 11 வணிக கட்டுமானம் மற்றும் சிறப்புப் பொறியியல் பிரிவுகளில் 43+ ஆண்டுகள் ஒருங்கிணைந்த அனுபவத்துடன் 179+ திட்டங்களை நிறைவு செய்துள்ளது.`
              : `Headquartered in Chennai, ${BUSINESS.legalName} brings together 43+ years of combined engineering experience and 179+ completed projects across 11 commercial construction and specialist engineering categories throughout South India.`}
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#202724] text-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <Tilt3DCard intensity={5}>
              <div className="bg-black border border-white/10 rounded-sm p-8 flex items-center justify-center">
                <img
                  src={BUSINESS.logoOriginalPath}
                  alt="Original attached V-Will Engineering VW upward arrow monogram logo"
                  className="max-h-48 w-auto object-contain"
                />
              </div>
            </Tilt3DCard>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#F7F5EF] p-4 rounded-sm flex items-center justify-center">
                <VWillLogo variant="light-bg" size="sm" />
              </div>
              <div className="bg-[#0B493B] p-4 rounded-sm flex items-center justify-center border border-white/15">
                <VWillLogo variant="dark-bg" size="sm" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold text-[#C6A46A]">{t.emblemEyebrow}</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F7F5EF]">{t.emblemH3}</h2>
            <p className="text-sm sm:text-base text-[#F7F5EF]/80 leading-relaxed">
              {isTa
                ? 'எங்கள் அதிகாரப்பூர்வ VW சின்னம் வலுவான கட்டுமான மூலைவிட்டங்களையும் மேல்நோக்கிய வளர்ச்சி அம்பையும் ஒன்றிணைக்கிறது.'
                : 'Our official VW monogram fuses heavy architectural diagonals with an ascending arrow, reflecting structural stability paired with reliable delivery across South India commercial projects.'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-[#161B19] border border-white/10 rounded-sm p-4">
                <p className="text-xs font-bold text-[#6D93E8]">Steel-Cobalt &ldquo;V&rdquo;</p>
                <p className="mt-1.5 text-xs text-[#F7F5EF]/80 leading-relaxed">
                  Represents engineering discipline, structural clarity and dependable civil execution.
                </p>
              </div>
              <div className="bg-[#161B19] border border-white/10 rounded-sm p-4">
                <p className="text-xs font-bold text-[#FAF192]">Luminous Gold &ldquo;W&rdquo;</p>
                <p className="mt-1.5 text-xs text-[#F7F5EF]/80 leading-relaxed">
                  Connects directly to the V, symbolising seamless handover across our 11 service categories.
                </p>
              </div>
              <div className="bg-[#161B19] border border-white/10 rounded-sm p-4">
                <p className="text-xs font-bold text-[#C6A46A]">Upward Arrow Terminal</p>
                <p className="mt-1.5 text-xs text-[#F7F5EF]/80 leading-relaxed">
                  Projects lasting commercial building value, durability and forward progress.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F7F5EF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202724]">
              {isTa ? 'நிறுவனத் தலைமை' : 'Company Leadership'}
            </h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {LEADERSHIP.map((leader) => (
                <div key={leader.name} className="bg-white border border-[#B9B9B1]/70 rounded-sm p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-sm bg-[#202724] border border-[#C6A46A]/50 flex items-center justify-center shrink-0">
                      <span className="font-display text-xl font-extrabold text-[#C6A46A]">
                        {leader.initials}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#202724]">{leader.name}</h3>
                      <p className="text-sm font-semibold text-[#0B493B]">
                        {isTa ? leader.roleTa : leader.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-[#454F4B] leading-relaxed">
                    {isTa ? leader.focusTa : leader.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202724]">
              {isTa ? 'எங்கள் செயல்பாட்டுத் தூண்கள்' : 'How We Stand Behind Our Work'}
            </h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WHY_CHOOSE_PILLARS.map((p) => (
                <div key={p.index} className="bg-white border border-[#B9B9B1]/70 rounded-sm p-5">
                  <span className="text-xs font-bold text-[#9E7D45] tabular-nums">{p.index}</span>
                  <h3 className="mt-2 text-base font-bold text-[#202724]">
                    {isTa ? p.titleTa : p.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                    {isTa ? p.descriptionTa : p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0B493B] text-[#F7F5EF] rounded-sm p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h2 className="text-xl font-bold">{t.ctaH2}</h2>
              <p className="text-sm text-[#F7F5EF]/80 mt-1">{t.ctaSub}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/', 'enquiry-form')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#202724] bg-[#C6A46A] hover:bg-[#d4b680] rounded-sm transition-colors whitespace-nowrap cursor-pointer min-h-[46px]"
            >
              <span>{t.formSubmit}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export function ProjectsPage({ lang, onNavigate, onPreselectAndScroll }: PageNavProps) {
  const isTa = lang === 'ta';
  const t = UI_COPY[lang];
  const [filter, setFilter] = useState<'All' | ProjectCaseStudy['category']>('All');
  const [selected, setSelected] = useState<ProjectCaseStudy | null>(null);

  const cats: Array<'All' | ProjectCaseStudy['category']> = [
    'All',
    'Construction',
    'Renovation',
    'Flooring',
    'Waterproofing',
    'Infrastructure',
  ];

  const items =
    filter === 'All' ? PROJECT_PORTFOLIO : PROJECT_PORTFOLIO.filter((p) => p.category === filter);

  return (
    <main>
      <section className="bg-[#F7F5EF] pt-8 pb-16 border-b border-[#B9B9B1]/50">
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
            <span className="text-[#202724] font-semibold">{t.navProjects}</span>
          </nav>

          <p className="text-xs font-semibold text-[#0B493B]">{t.heroProof1}</p>
          <h1
            className="mt-2 font-display font-extrabold text-[#202724] tracking-tight leading-[1.12]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
          >
            {t.projH2}
          </h1>
          <p className="mt-4 text-base text-[#454F4B] max-w-2xl leading-relaxed">{t.projSub}</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={`px-4 py-2 text-sm font-medium rounded-sm border transition-colors cursor-pointer ${
                  filter === c
                    ? 'bg-[#0B493B] text-[#F7F5EF] border-[#0B493B]'
                    : 'bg-white text-[#202724] border-[#B9B9B1] hover:border-[#0B493B]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((project) => (
              <Tilt3DCard key={project.slug} intensity={3.5} className="h-full">
                <article className="h-full bg-white border border-[#B9B9B1]/70 rounded-sm overflow-hidden flex flex-col">
                  <div className="aspect-[16/10] bg-[#202724] overflow-hidden">
                    <img
                      src={project.imagePath}
                      alt={project.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#0B493B] font-semibold">
                        {isTa ? project.categoryTa : project.category} ·{' '}
                        {isTa ? project.regionTa : project.region}
                      </p>
                      <h2 className="mt-2 text-lg font-bold text-[#202724]">
                        {isTa ? project.titleTa : project.title}
                      </h2>
                      <p className="mt-2 text-sm text-[#454F4B] leading-relaxed">
                        {isTa ? project.scopeSummaryTa : project.scopeSummary}
                      </p>
                      <p className="mt-3 text-[11px] text-[#454F4B]/80">{project.documentationNote}</p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#B9B9B1]/40">
                      <button
                        type="button"
                        onClick={() => {
                          trackEvent('view_project', { project_slug: project.slug });
                          setSelected(project);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B493B] hover:underline cursor-pointer"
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
        </div>
      </section>

      <ProjectLightbox
        project={selected}
        onClose={() => setSelected(null)}
        onRequestEstimate={(serviceSlug) => {
          const matched = SERVICES.find((s) => s.slug === serviceSlug);
          if (onPreselectAndScroll) {
            onPreselectAndScroll({ serviceContext: matched?.name || '' });
          } else {
            onNavigate('/', 'enquiry-form');
          }
        }}
      />
    </main>
  );
}

export function LocationsPage({ lang, onNavigate }: PageNavProps) {
  const isTa = lang === 'ta';
  const t = UI_COPY[lang];
  const [selectedCity, setSelectedCity] = useState('');

  return (
    <main>
      <section className="bg-[#F7F5EF] pt-8 pb-16 border-b border-[#B9B9B1]/50">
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
            <span className="text-[#202724] font-semibold">
              {isTa ? 'தென்னிந்தியா பகுதிகள்' : 'South India Locations'}
            </span>
          </nav>

          <p className="text-xs font-semibold text-[#0B493B]">{t.locEyebrow}</p>
          <h1
            className="mt-2 font-display font-extrabold text-[#202724] tracking-tight leading-[1.12]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
          >
            {t.locH2}
          </h1>
          <p className="mt-4 text-base text-[#454F4B] max-w-3xl leading-relaxed">{t.locSub}</p>

          <div className="mt-10">
            <SouthIndiaCoverage
              lang={lang}
              onSelectCity={(c) => {
                setSelectedCity(c);
                const el = document.getElementById('location-enquiry');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            />
          </div>
        </div>
      </section>

      <section id="location-enquiry" className="py-16 bg-[#EFECE3]">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202724] mb-3">
            {t.ctaH2}
          </h2>
          <p className="text-sm sm:text-base text-[#454F4B] mb-6">{t.ctaSub}</p>
          <EnquiryForm
            defaultCity={selectedCity}
            sourcePage="/locations/"
            lang={lang}
            onNavigatePrivacy={() => onNavigate('/privacy-policy/')}
          />
        </div>
      </section>
    </main>
  );
}

export function LegalPage({
  type,
  onNavigate,
}: {
  type: 'privacy' | 'terms';
  onNavigate: (path: string) => void;
}) {
  const isPrivacy = type === 'privacy';
  return (
    <main className="bg-[#F7F5EF] py-12 sm:py-16">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#454F4B] mb-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#0B493B]"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#B9B9B1]" />
          <span className="text-[#202724] font-semibold">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
          </span>
        </nav>

        <h1 className="text-3xl font-extrabold text-[#202724]">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
        </h1>
        <p className="mt-2 text-xs text-[#454F4B]">
          {BUSINESS.legalName} · Effective December 2026
        </p>

        <div className="mt-8 bg-white border border-[#B9B9B1]/70 rounded-sm p-6 sm:p-8 space-y-5 text-sm sm:text-base text-[#454F4B] leading-relaxed">
          {isPrivacy ? (
            <>
              <h2 className="text-lg font-bold text-[#202724]">1. Information We Collect</h2>
              <p>
                When you submit an enquiry, we collect only the details you provide in the form: your Name, Phone Number, Email, and City across South India.
              </p>
              <h2 className="text-lg font-bold text-[#202724]">2. How We Use Your Details</h2>
              <p>
                Your details are used strictly by {BUSINESS.legalName} to review service availability, contact you by phone, WhatsApp, or email regarding your commercial project, arrange site assessments where required, and prepare estimates. We never sell or rent your contact details.
              </p>
              <h2 className="text-lg font-bold text-[#202724]">3. Data Protection &amp; Removal</h2>
              <p>
                To request correction or deletion of your enquiry details, email{' '}
                <a href={`mailto:${BUSINESS.email}`} className="text-[#0B493B] font-semibold underline">
                  {BUSINESS.email}
                </a>{' '}
                or call {BUSINESS.phoneDisplay}.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-lg font-bold text-[#202724]">1. Website Information</h2>
              <p>
                Information on {BUSINESS.domain} introduces the commercial construction and specialist engineering services offered by {BUSINESS.legalName} across South India. Visual assets marked as illustrative represent general engineering scope rather than guaranteed outcomes for any specific site.
              </p>
              <h2 className="text-lg font-bold text-[#202724]">2. Estimates, Scope &amp; Scheduling</h2>
              <p>
                Submitting an enquiry does not constitute a binding quotation or construction contract. All project pricing, material specifications, site visits and schedules are confirmed formally in writing after scope review and site assessment.
              </p>
              <h2 className="text-lg font-bold text-[#202724]">3. Contact</h2>
              <p>
                Questions regarding these terms may be sent to{' '}
                <a href={`mailto:${BUSINESS.email}`} className="text-[#0B493B] font-semibold underline">
                  {BUSINESS.email}
                </a>
                .
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
