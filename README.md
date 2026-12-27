# V-Will Engineering Private Limited – Corporate Website & Lead Funnel

Implementation of the V-Will Engineering digital experience and lead generation blueprint for South India commercial construction and specialist engineering services.

## Included Deliverables
- **Homepage (`/`)**: All 15 sections in blueprint order (sticky header, luxury 3D-tilted hero with full English/Tamil parity toggle, trust statistics, customer problem recognition, filterable 11-service portfolio, Why Choose V-Will, filterable project scope portfolio + lightbox, 4-step process, leadership & analyzed brand emblem showcase, interactive South India regional coverage map, honest planning urgency CTA, client reference policy, AEO/GEO FAQ accordion, master contact form (`Name`, `Phone Number`, `Email`, `City`, `Submit An Enquiry`), and corporate footer).
- **11 Dedicated Service Landing Pages**: `/commercial-construction/`, `/renovation/`, `/waterproofing/`, `/epoxy-coating/`, `/interior-works/`, `/construction-joint-filling/`, `/granite-tiles-work/`, `/plumbing/`, `/road-works/`, `/paver-kerb-stone/`, `/false-ceiling/`.
- **Supporting Pages**: `/about-us/`, `/projects/`, `/locations/`, `/privacy-policy/`, `/terms/`.
- **Backend Enquiry API (`server.ts`)**: `POST /api/enquiries` with server-side validation, Indian mobile number verification, honeypot spam protection, rate limiting, duplicate handling, lead qualification scoring (0–100), UTM attribution capture, and optional HTTPS CRM webhook forwarding.
- **Technical SEO & AEO**: Dynamic per-route `<title>`, meta descriptions, canonical links, OpenGraph/Twitter tags, verified JSON-LD (`Organization`, `WebSite`, `Person`, `Service`), `/public/robots.txt`, and `/public/sitemap.xml`.

## Environment Variables
Configure in `.env` (never commit secrets):
- `APP_URL`: Production website URL (`https://www.vwillengineering.com`)
- `WHATSAPP_CLOUD_API_TOKEN`: Meta WhatsApp Business Cloud API token for automatic backend delivery to V-Will WhatsApp chat
- `WHATSAPP_PHONE_NUMBER_ID`: Meta WhatsApp Business Cloud API Phone Number ID
- `WHATSAPP_RECIPIENT_PHONE`: V-Will Engineering WhatsApp number without `+` (defaults to `918971122228`)
- `CRM_WEBHOOK_URL`: Optional HTTPS CRM endpoint to receive validated enquiry payloads
- `CRM_API_KEY`: Optional server-side Bearer token for `CRM_WEBHOOK_URL`

## Pre-Production Asset & Verification Checklist (Appendix B)
Before publishing to production, replace clearly labelled illustrative assets with client-approved company records:
1. Official verified Chennai postal address and phone/WhatsApp ownership confirmation (`+91 89711 22228`, `murugesan@v-will.in`).
2. Approved portraits and short biographies for M. Srikanth (Director) and A. Murugesan (Vice President).
3. Verified V-Will project photography for the hero banner, service cards, and real project case studies from the 179+ completed project register.
4. Written client-approved testimonials (if publishing named reviews).
5. End-to-end CRM webhook test lead verification and device QA across 320px–1920px viewports.
