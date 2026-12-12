import crypto from 'crypto';

const DEFAULT_VWILL_WHATSAPP = '918971212228';

const ALLOWED_SERVICES = new Set([
  'Commercial Construction',
  'Renovation',
  'Waterproofing',
  'Epoxy Coating',
  'Interior Work',
  'Construction Joint Filling',
  'Granite & Tiles Work',
  'Plumbing',
  'Road Work',
  'Paver & Kerb Stone Laying',
  'False Ceiling',
  'Multiple Services',
  'Not Sure – Need Guidance',
]);

const MAJOR_SERVICEABLE_DISTRICTS = new Set([
  'Chennai',
  'Chengalpattu',
  'Kanchipuram',
  'Tiruvallur',
  'Coimbatore',
  'Tiruppur',
  'Erode',
  'Salem',
  'Trichy (Tiruchirappalli)',
  'Madurai',
  'Hosur / Krishnagiri',
  'Vellore',
  'Thanjavur',
  'Thoothukudi',
  'Tirunelveli',
]);

export interface EnquiryRecord {
  leadId: string;
  createdAt: string;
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
  sourcePage: string;
  campaignTargetLocation: string;
  utm: {
    source: string;
    medium: string;
    campaign: string;
    content: string;
    term: string;
  };
  consentGiven: boolean;
  consentTimestamp: string;
  privacyNoticeVersion: string;
  qualificationScore: number;
  routingTier: 'priority_sales' | 'qualified_followup' | 'nurture_clarify' | 'verification';
  assignedOwner: string;
  whatsappDelivered: boolean;
}

export interface EnquiryResult {
  status: number;
  body: Record<string, unknown>;
}

const recentSubmissions = new Map<string, { leadId: string; timestamp: number; whatsappMessage: string }>();
const rateLimitStore = new Map<string, number[]>();
const leadStore: EnquiryRecord[] = [];

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function normalizeIndianMobile(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return `+91${digits}`;
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return `+${digits}`;
  }
  if (digits.length === 11 && digits.startsWith('0') && /^[6-9]\d{9}$/.test(digits.slice(1))) {
    return `+91${digits.slice(1)}`;
  }
  return null;
}

function getRecipientWhatsAppDigits(): string {
  const configured = (process.env.WHATSAPP_RECIPIENT_PHONE || DEFAULT_VWILL_WHATSAPP).replace(/\D/g, '');
  return /^\d{10,15}$/.test(configured) ? configured : DEFAULT_VWILL_WHATSAPP;
}

function scoreLead(input: {
  budgetBand: string;
  startTimeline: string;
  service: string;
  description: string;
  district: string;
  projectType: string;
  mobileValid: boolean;
}): {
  score: number;
  routingTier: EnquiryRecord['routingTier'];
} {
  let score = 0;

  const budgetScores: Record<string, number> = {
    'Above ₹1 crore': 30,
    '₹50 lakh–₹1 crore': 28,
    '₹25–50 lakh': 24,
    '₹10–25 lakh': 20,
    '₹5–10 lakh': 14,
    'Below ₹5 lakh': 8,
    'Not decided': 10,
  };
  score += budgetScores[input.budgetBand] ?? 10;

  const timelineScores: Record<string, number> = {
    'Immediately': 20,
    'Within 30 days': 18,
    'Within 1–3 months': 14,
    'Planning for later': 9,
    'Just researching': 5,
  };
  score += timelineScores[input.startTimeline] ?? 8;

  score += input.service && input.service !== 'Not Sure – Need Guidance' ? 10 : 5;
  if (input.description.length >= 12) score += 5;
  score += MAJOR_SERVICEABLE_DISTRICTS.has(input.district) ? 15 : 10;
  score += input.projectType ? 10 : 5;
  if (input.mobileValid) score += 10;

  const bounded = Math.min(100, Math.max(0, score));
  let routingTier: EnquiryRecord['routingTier'] = 'verification';
  if (bounded >= 75) routingTier = 'priority_sales';
  else if (bounded >= 50) routingTier = 'qualified_followup';
  else if (bounded >= 25) routingTier = 'nurture_clarify';

  return { score: bounded, routingTier };
}

function assignRegionalOwner(district: string, service: string): string {
  const chennaiBelt = new Set(['Chennai', 'Chengalpattu', 'Kanchipuram', 'Tiruvallur', 'Vellore']);
  const westBelt = new Set(['Coimbatore', 'Tiruppur', 'Erode', 'Salem', 'Hosur / Krishnagiri']);
  if (chennaiBelt.has(district)) return `Chennai & North TN Desk (${service})`;
  if (westBelt.has(district)) return `Western TN Engineering Desk (${service})`;
  return `Central & South TN Desk (${service})`;
}

function formatWhatsAppMessage(record: Omit<EnquiryRecord, 'whatsappDelivered'>): string {
  const lines = [
    'Hello V-Will Engineering Team,',
    `New Construction Project Enquiry (${record.leadId})`,
    '',
    `Name: ${record.name}`,
    `Mobile: ${record.mobile}`,
    `Service Needed: ${record.service}`,
    `Location: ${record.district}`,
  ];

  if (record.projectType) lines.push(`Property Type: ${record.projectType}`);
  if (record.budgetBand) lines.push(`Approx. Budget: ${record.budgetBand}`);
  if (record.startTimeline) lines.push(`Start Timeline: ${record.startTimeline}`);
  if (record.projectArea) lines.push(`Approx. Area: ${record.projectArea}`);
  if (record.description) lines.push(`Project Note: ${record.description}`);

  lines.push('');
  lines.push(`Desk: ${record.assignedOwner}`);
  return lines.join('\n');
}

function buildWhatsAppChatUrl(message: string): string {
  const recipient = getRecipientWhatsAppDigits();
  return `https://wa.me/${recipient}?text=${encodeURIComponent(message)}`;
}

async function sendToWhatsAppCloudApi(message: string): Promise<boolean> {
  const token = process.env.WHATSAPP_CLOUD_API_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  if (!token || !phoneNumberId || !/^\d{6,25}$/.test(phoneNumberId)) {
    return false;
  }

  const recipient = getRecipientWhatsAppDigits();
  const endpoint = `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: recipient,
        type: 'text',
        text: {
          preview_url: false,
          body: message,
        },
      }),
      signal: AbortSignal.timeout(6000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

function isSafeExternalWebhook(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.endsWith('.local') ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export async function processEnquirySubmission(
  rawBody: unknown,
  clientIp: string
): Promise<EnquiryResult> {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const timestamps = (rateLimitStore.get(clientIp) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= 10) {
    return {
      status: 429,
      body: {
        ok: false,
        error:
          'Too many enquiry attempts from your connection. Please wait a few minutes or call +91 89712 12228 directly.',
      },
    };
  }
  timestamps.push(now);
  rateLimitStore.set(clientIp, timestamps);

  const body =
    rawBody && typeof rawBody === 'object' ? (rawBody as Record<string, unknown>) : {};

  // Honeypot spam trap
  if (cleanText(body.company_website, 120).length > 0) {
    const ref = `VW-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    return {
      status: 200,
      body: {
        ok: true,
        referenceId: ref,
        duplicate: false,
        whatsappDelivered: false,
        whatsappUrl: buildWhatsAppChatUrl(
          'Hello V-Will Engineering Team, I would like to discuss a project.'
        ),
        message: 'Thanks for reaching out! Your project enquiry has been received.',
      },
    };
  }

  const name = cleanText(body.name, 100);
  const rawMobile = cleanText(body.mobile, 30);
  const service = cleanText(body.service, 80);
  const district = cleanText(body.district, 80);
  const otherDistrict = cleanText(body.otherDistrict, 80);
  const projectType = cleanText(body.projectType, 80);
  const budgetBand = cleanText(body.budgetBand, 60);
  const startTimeline = cleanText(body.startTimeline, 60);
  const projectArea = cleanText(body.projectArea, 60);
  const description = cleanText(body.description, 800);
  const sourcePage = cleanText(body.sourcePage, 160) || '/';
  const campaignTargetLocation = cleanText(body.campaignTargetLocation, 80);
  const consentGiven = body.consentGiven === true;

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = 'Please enter your full name (at least 2 letters).';
  }

  const normalizedMobile = normalizeIndianMobile(rawMobile);
  if (!normalizedMobile) {
    fieldErrors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!ALLOWED_SERVICES.has(service)) {
    fieldErrors.service = 'Please select the construction or engineering service you need.';
  }

  if (!district) {
    fieldErrors.district = 'Please select your project district or city in Tamil Nadu.';
  }

  if (district === 'Other District in Tamil Nadu' && otherDistrict.length < 2) {
    fieldErrors.otherDistrict = 'Please enter your project town or district name.';
  }

  if (!consentGiven) {
    fieldErrors.consentGiven =
      'Please confirm permission for V-Will Engineering to contact you on WhatsApp or phone.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors,
      },
    };
  }

  const effectiveDistrict = district === 'Other District in Tamil Nadu' ? otherDistrict : district;
  const dedupeKey = crypto
    .createHash('sha256')
    .update(`${normalizedMobile}:${service}`)
    .digest('hex');

  const existing = recentSubmissions.get(dedupeKey);
  if (existing && now - existing.timestamp < 10 * 60 * 1000) {
    return {
      status: 200,
      body: {
        ok: true,
        duplicate: true,
        referenceId: existing.leadId,
        assignedDesk: assignRegionalOwner(effectiveDistrict, service),
        whatsappDelivered: false,
        whatsappUrl: buildWhatsAppChatUrl(existing.whatsappMessage),
        whatsappMessage: existing.whatsappMessage,
        message: 'Thanks for reaching out! We already received your enquiry a short while ago.',
      },
    };
  }

  const { score, routingTier } = scoreLead({
    budgetBand,
    startTimeline,
    service,
    description,
    district: effectiveDistrict,
    projectType,
    mobileValid: true,
  });

  const leadId = `VW-${new Date().getFullYear().toString().slice(-2)}${crypto
    .randomBytes(3)
    .toString('hex')
    .toUpperCase()}`;

  const utmRaw =
    body.utm && typeof body.utm === 'object' ? (body.utm as Record<string, unknown>) : {};
  const baseRecord: Omit<EnquiryRecord, 'whatsappDelivered'> = {
    leadId,
    createdAt: new Date().toISOString(),
    name,
    mobile: normalizedMobile!,
    service,
    district: effectiveDistrict,
    otherDistrict,
    projectType,
    budgetBand,
    startTimeline,
    projectArea,
    description,
    sourcePage,
    campaignTargetLocation,
    utm: {
      source: cleanText(utmRaw.source, 80),
      medium: cleanText(utmRaw.medium, 80),
      campaign: cleanText(utmRaw.campaign, 120),
      content: cleanText(utmRaw.content, 120),
      term: cleanText(utmRaw.term, 120),
    },
    consentGiven: true,
    consentTimestamp: new Date().toISOString(),
    privacyNoticeVersion: '2026-12-v1',
    qualificationScore: score,
    routingTier,
    assignedOwner: assignRegionalOwner(effectiveDistrict, service),
  };

  const whatsappMessage = formatWhatsAppMessage(baseRecord);
  const whatsappUrl = buildWhatsAppChatUrl(whatsappMessage);
  const whatsappDelivered = await sendToWhatsAppCloudApi(whatsappMessage);

  const record: EnquiryRecord = {
    ...baseRecord,
    whatsappDelivered,
  };

  leadStore.push(record);
  if (leadStore.length > 500) {
    leadStore.shift();
  }
  recentSubmissions.set(dedupeKey, { leadId, timestamp: now, whatsappMessage });

  const crmWebhookUrl = process.env.CRM_WEBHOOK_URL?.trim();
  if (crmWebhookUrl && isSafeExternalWebhook(crmWebhookUrl)) {
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (process.env.CRM_API_KEY) {
        headers['Authorization'] = `Bearer ${process.env.CRM_API_KEY}`;
      }
      await fetch(crmWebhookUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(5000),
      });
    } catch {
      // Non-blocking fallback
    }
  }

  return {
    status: 201,
    body: {
      ok: true,
      duplicate: false,
      referenceId: leadId,
      assignedDesk: record.assignedOwner,
      whatsappDelivered,
      whatsappUrl,
      whatsappMessage,
      message: 'Thanks for reaching out! Your project enquiry has been sent successfully.',
    },
  };
}
