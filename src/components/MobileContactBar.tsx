import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS, UI_COPY, type Lang } from '../data/siteData';
import { trackEvent } from '../lib/analytics';

/**
 * Slim mobile persistent contact bar (well within 15% mobile viewport cap).
 * Provides instant Call & WhatsApp access for South India mobile visitors.
 */
export function MobileContactBar({ lang = 'en' }: { lang?: Lang }) {
  const t = UI_COPY[lang];
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#202724] border-t border-[#C6A46A]/35 px-3 py-2 shadow-lg"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={BUSINESS.phoneHref}
          onClick={() => trackEvent('click_call', { location: 'mobile_sticky_bar' })}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-sm bg-[#0B493B] text-[#F7F5EF] text-sm font-semibold whitespace-nowrap"
        >
          <Phone className="w-4 h-4 text-[#C6A46A] shrink-0" />
          <span>{t.mobileCall}</span>
        </a>
        <a
          href={BUSINESS.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('click_whatsapp', { location: 'mobile_sticky_bar' })}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-sm bg-[#F7F5EF] text-[#202724] text-sm font-semibold whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 text-[#0B493B] shrink-0" />
          <span>{t.mobileWa}</span>
        </a>
      </div>
    </div>
  );
}
