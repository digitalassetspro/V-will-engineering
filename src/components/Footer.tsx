import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS, SERVICES, type Lang } from '../data/siteData';
import { VWillLogo } from './VWillLogo';
import { trackEvent } from '../lib/analytics';

interface FooterProps {
  lang: Lang;
  onNavigate: (path: string, sectionId?: string) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const isTa = lang === 'ta';
  const handleNav = (e: React.MouseEvent, path: string, sectionId?: string) => {
    e.preventDefault();
    onNavigate(path, sectionId);
  };

  return (
    <footer className="bg-[#0B493B] text-[#F7F5EF] border-t border-[#C6A46A]/30 pb-20 md:pb-12">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Identity & Verified Contact */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-flex items-center"
            >
              <VWillLogo variant="dark-bg" size="md" />
            </a>
            <p className="text-sm font-medium text-[#C6A46A] tracking-wide">
              {isTa ? BUSINESS.taglineTa : BUSINESS.tagline}
            </p>
            <p className="text-sm text-[#F7F5EF]/85 leading-relaxed max-w-sm">
              {isTa
                ? `${BUSINESS.legalName} தென்னிந்தியா முழுவதும் வணிக கட்டிட கட்டுமானம், புதுப்பித்தல், வாட்டர்ப்ரூஃபிங், எபாக்சி ஃப்ளோரிங் மற்றும் சிறப்புப் பொறியியல் சேவைகளை வழங்குகிறது.`
                : `${BUSINESS.legalName} delivers commercial building construction, renovation, waterproofing, epoxy coating and specialist engineering services across South India.`}
            </p>
            <div className="space-y-2.5 pt-1 text-sm text-[#F7F5EF]/90">
              <a
                href={BUSINESS.phoneHref}
                onClick={() => trackEvent('click_call', { location: 'footer' })}
                className="flex items-center gap-2.5 hover:text-[#C6A46A] transition-colors w-fit"
              >
                <Phone className="w-4 h-4 text-[#C6A46A] shrink-0" />
                <span className="tabular-nums font-medium">{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', { location: 'footer' })}
                className="flex items-center gap-2.5 hover:text-[#C6A46A] transition-colors w-fit"
              >
                <MessageCircle className="w-4 h-4 text-[#C6A46A] shrink-0" />
                <span>{isTa ? 'வாட்ஸ்அப் பொறியியல் பிரிவு' : 'WhatsApp Engineering Desk'}</span>
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-2.5 hover:text-[#C6A46A] transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-[#C6A46A] shrink-0" />
                <span>{BUSINESS.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-[#F7F5EF]/80">
                <MapPin className="w-4 h-4 text-[#C6A46A] shrink-0 mt-0.5" />
                <span>
                  {isTa
                    ? 'சென்னை · திட்ட அளவைப் பொறுத்து தென்னிந்தியா முழுவதும் சேவை'
                    : 'Chennai · Serving South India subject to project scope and availability'}
                </span>
              </div>
            </div>
          </div>

          {/* 11 Services Links */}
          <div className="lg:col-span-5">
            <h2 className="text-sm font-semibold text-[#C6A46A] mb-4">
              {isTa ? '11 பொறியியல் சேவைப் பிரிவுகள்' : '11 Engineering Service Categories'}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#F7F5EF]/85">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`/${service.slug}/`}
                    onClick={(e) => handleNav(e, `/${service.slug}/`)}
                    className="hover:text-[#C6A46A] transition-colors"
                  >
                    {isTa ? service.tamilName : service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Trust Links */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h2 className="text-sm font-semibold text-[#C6A46A] mb-4">
                {isTa ? 'நிறுவனம் & சேவைப் பகுதிகள்' : 'Company & Coverage'}
              </h2>
              <ul className="space-y-2.5 text-sm text-[#F7F5EF]/85">
                <li>
                  <a
                    href="/about-us/"
                    onClick={(e) => handleNav(e, '/about-us/')}
                    className="hover:text-[#C6A46A] transition-colors"
                  >
                    {isTa ? 'V-Will Engineering பற்றி' : 'About V-Will Engineering'}
                  </a>
                </li>
                <li>
                  <a
                    href="/projects/"
                    onClick={(e) => handleNav(e, '/projects/')}
                    className="hover:text-[#C6A46A] transition-colors"
                  >
                    {isTa ? 'திட்டப் பணிகள் & மாதிரிகள்' : 'Project Portfolio & Scope'}
                  </a>
                </li>
                <li>
                  <a
                    href="/locations/"
                    onClick={(e) => handleNav(e, '/locations/')}
                    className="hover:text-[#C6A46A] transition-colors"
                  >
                    {isTa ? 'தென்னிந்தியா சேவைப் பகுதிகள்' : 'South India Service Areas'}
                  </a>
                </li>
                <li>
                  <a
                    href="/#enquiry-form"
                    onClick={(e) => handleNav(e, '/', 'enquiry-form')}
                    className="hover:text-[#C6A46A] transition-colors"
                  >
                    {isTa ? 'விசாரணை சமர்ப்பிக்கவும்' : 'Submit An Enquiry'}
                  </a>
                </li>
              </ul>
            </div>

            <div className="pt-2 border-t border-white/15">
              <ul className="space-y-2 text-sm text-[#F7F5EF]/75">
                <li>
                  <a
                    href="/privacy-policy/"
                    onClick={(e) => handleNav(e, '/privacy-policy/')}
                    className="hover:text-[#F7F5EF] transition-colors"
                  >
                    {isTa ? 'தனியுரிமைக் கொள்கை' : 'Privacy Policy'}
                  </a>
                </li>
                <li>
                  <a
                    href="/terms/"
                    onClick={(e) => handleNav(e, '/terms/')}
                    className="hover:text-[#F7F5EF] transition-colors"
                  >
                    {isTa ? 'பயன்பாட்டு விதிமுறைகள்' : 'Terms of Use'}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Legal Row */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F7F5EF]/70">
          <p>
            © {new Date().getFullYear()} {BUSINESS.legalName}. All rights reserved.
          </p>
          <p>
            {isTa
              ? '43+ ஆண்டுகள் ஒருங்கிணைந்த பொறியியல் அனுபவம் · 179+ நிறைவடைந்த திட்டங்கள் · தென்னிந்தியா'
              : '43+ Years of Combined Engineering Experience · 179+ Completed Projects · South India'}
          </p>
        </div>
      </div>
    </footer>
  );
}
