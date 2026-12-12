export type AnalyticsEventName =
  | 'page_view'
  | 'view_service'
  | 'view_project'
  | 'click_call'
  | 'click_whatsapp'
  | 'form_start'
  | 'generate_lead';

export interface UtmAttribution {
  source: string;
  medium: string;
  campaign: string;
  content: string;
  term: string;
  campaignTargetLocation: string;
}

const UTM_STORAGE_KEY = 'vwill_utm_attribution_v1';

/**
 * Captures UTM parameters & campaign region context without storing any PII in URLs or logs.
 */
export function captureUtmParams(): UtmAttribution {
  if (typeof window === 'undefined') {
    return {
      source: '',
      medium: '',
      campaign: '',
      content: '',
      term: '',
      campaignTargetLocation: '',
    };
  }

  const params = new URLSearchParams(window.location.search);
  const incoming: UtmAttribution = {
    source: params.get('utm_source') || '',
    medium: params.get('utm_medium') || '',
    campaign: params.get('utm_campaign') || '',
    content: params.get('utm_content') || '',
    term: params.get('utm_term') || '',
    campaignTargetLocation: params.get('region') || params.get('utm_term') || '',
  };

  const hasIncoming = Object.values(incoming).some((v) => v.length > 0);
  if (hasIncoming) {
    try {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(incoming));
    } catch {
      // Ignore storage quota / restricted iframe contexts
    }
    return incoming;
  }

  try {
    const saved = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved) as UtmAttribution;
    }
  } catch {
    // Ignore storage read errors
  }

  return incoming;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Fires privacy-safe structured conversion events (matching Section 11 event taxonomy)
 * to window.dataLayer when present—never attaching personal phone numbers or names.
 */
export function trackEvent(
  event: AnalyticsEventName,
  payload: Record<string, string | number | boolean> = {}
) {
  if (typeof window === 'undefined') return;
  const safeEvent = {
    event,
    page_path: window.location.pathname,
    timestamp: new Date().toISOString(),
    ...payload,
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(safeEvent);
  }
}
