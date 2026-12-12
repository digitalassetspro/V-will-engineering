import React, { useState } from 'react';
import type { ServiceItem } from '../data/siteData';

/**
 * Renders either the generated high-fidelity architectural visual (with resilient fallback)
 * or a precision engineered architectural cross-section SVG diagram for specialist technical services.
 */
export function ServiceVisual({
  service,
  className = 'w-full aspect-[4/3]',
  showIllustrativeCaption = false,
}: {
  service: ServiceItem;
  className?: string;
  showIllustrativeCaption?: boolean;
}) {
  const [imgError, setImgError] = useState(false);

  if (service.imagePath && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#202724] ${className}`}>
        <img
          src={service.imagePath}
          alt={service.imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        {showIllustrativeCaption && (
          <span className="absolute bottom-2 left-2 right-2 text-[11px] leading-tight text-[#F7F5EF]/90 bg-[#202724]/80 px-2.5 py-1">
            Illustrative visual · Verified V-Will project photography slot
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#18221E] flex flex-col justify-between p-5 border-b border-[#202724]/15 ${className}`}
      role="img"
      aria-label={service.imageAlt}
    >
      <div className="flex items-center justify-between text-[11px] font-medium text-[#C6A46A] tracking-wide">
        <span>Technical Specification Diagram</span>
        <span className="tabular-nums text-[#B9B9B1]">Service {service.index}</span>
      </div>

      <div className="my-auto py-3">
        {service.diagramType === 'joint-filling' && <JointFillingDiagram />}
        {service.diagramType === 'granite-tiles' && <GraniteTilesDiagram />}
        {service.diagramType === 'plumbing' && <PlumbingDiagram />}
        {service.diagramType === 'road-work' && <RoadWorkDiagram />}
        {service.diagramType === 'false-ceiling' && <FalseCeilingDiagram />}
        {!service.diagramType && <DefaultArchitecturalDiagram />}
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#B9B9B1] border-t border-white/10 pt-2">
        <span>{service.name}</span>
        <span>Civil Standard Detail</span>
      </div>
    </div>
  );
}

function JointFillingDiagram() {
  return (
    <svg viewBox="0 0 320 140" className="w-full h-28" fill="none">
      {/* Left & Right concrete slabs */}
      <rect x="14" y="42" width="124" height="74" fill="#283530" stroke="#B9B9B1" strokeWidth="1.2" />
      <rect x="182" y="42" width="124" height="74" fill="#283530" stroke="#B9B9B1" strokeWidth="1.2" />
      {/* Primer lines */}
      <line x1="139" y1="42" x2="139" y2="96" stroke="#C6A46A" strokeWidth="2" />
      <line x1="181" y1="42" x2="181" y2="96" stroke="#C6A46A" strokeWidth="2" />
      {/* Elastomeric sealant cap */}
      <path d="M140 44 Q160 52 180 44 L180 68 L140 68 Z" fill="#C6A46A" fillOpacity="0.9" />
      {/* Closed-cell backer rod */}
      <circle cx="160" cy="84" r="14" fill="#0B493B" stroke="#F7F5EF" strokeWidth="1.2" />
      {/* Base sub-slab */}
      <rect x="14" y="116" width="292" height="14" fill="#0B493B" fillOpacity="0.7" />
      {/* Labels */}
      <text x="26" y="76" fill="#F7F5EF" fontSize="10" fontFamily="sans-serif">RCC Slab</text>
      <text x="234" y="76" fill="#F7F5EF" fontSize="10" fontFamily="sans-serif">RCC Slab</text>
      <text x="160" y="26" textAnchor="middle" fill="#C6A46A" fontSize="10" fontFamily="sans-serif">PU / Polysulphide Sealant</text>
      <line x1="160" y1="30" x2="160" y2="48" stroke="#C6A46A" strokeWidth="1" strokeDasharray="2 2" />
    </svg>
  );
}

function GraniteTilesDiagram() {
  return (
    <svg viewBox="0 0 320 140" className="w-full h-28" fill="none">
      {/* Perspective floor grid */}
      <rect x="20" y="28" width="280" height="24" fill="#2E3B36" stroke="#C6A46A" strokeWidth="1.2" />
      <line x1="113" y1="28" x2="113" y2="52" stroke="#C6A46A" strokeWidth="2" />
      <line x1="207" y1="28" x2="207" y2="52" stroke="#C6A46A" strokeWidth="2" />
      {/* Notched adhesive bed */}
      <path
        d="M20 52 L28 62 L36 52 L44 62 L52 52 L60 62 L68 52 L76 62 L84 52 L92 62 L100 52 L108 62 L116 52 L124 62 L132 52 L140 62 L148 52 L156 62 L164 52 L172 62 L180 52 L188 62 L196 52 L204 62 L212 52 L220 62 L228 52 L236 62 L244 52 L252 62 L260 52 L268 62 L276 52 L284 62 L292 52 L300 62 L300 72 L20 72 Z"
        fill="#0B493B"
      />
      {/* Levelled screed & base */}
      <rect x="20" y="72" width="280" height="24" fill="#25312C" stroke="#B9B9B1" strokeWidth="1" />
      <rect x="20" y="96" width="280" height="22" fill="#1E2824" stroke="#B9B9B1" strokeWidth="0.8" strokeDasharray="3 3" />
      <text x="160" y="43" textAnchor="middle" fill="#F7F5EF" fontSize="10" fontFamily="sans-serif">Granite / Vitrified Tile + Epoxy Grout</text>
      <text x="160" y="87" textAnchor="middle" fill="#B9B9B1" fontSize="10" fontFamily="sans-serif">Laser-Levelled Screed Bed &amp; Polymer Adhesive</text>
    </svg>
  );
}

function PlumbingDiagram() {
  return (
    <svg viewBox="0 0 320 140" className="w-full h-28" fill="none">
      {/* Main vertical riser */}
      <rect x="46" y="18" width="12" height="104" rx="2" fill="#0B493B" stroke="#C6A46A" strokeWidth="1.2" />
      {/* Branch supply lines */}
      <path d="M58 42 H256" stroke="#C6A46A" strokeWidth="4" />
      <path d="M58 84 H210 V110 H284" stroke="#B9B9B1" strokeWidth="3.5" />
      {/* Valves / Pressure gauge */}
      <circle cx="132" cy="42" r="10" fill="#202724" stroke="#C6A46A" strokeWidth="1.5" />
      <path d="M132 42 L137 37" stroke="#F7F5EF" strokeWidth="1.5" />
      <rect x="242" y="34" width="24" height="16" rx="2" fill="#283530" stroke="#F7F5EF" strokeWidth="1" />
      <circle cx="164" cy="84" r="7" fill="#0B493B" stroke="#F7F5EF" strokeWidth="1.2" />
      <text x="132" y="24" textAnchor="middle" fill="#C6A46A" fontSize="9.5" fontFamily="sans-serif">Pressure-Tested Supply</text>
      <text x="164" y="106" textAnchor="middle" fill="#B9B9B1" fontSize="9.5" fontFamily="sans-serif">Sloped SWR Drainage Line</text>
    </svg>
  );
}

function RoadWorkDiagram() {
  return (
    <svg viewBox="0 0 320 140" className="w-full h-28" fill="none">
      {/* Wearing course with camber */}
      <path d="M20 44 Q160 32 300 44 L300 60 L20 60 Z" fill="#2D3733" stroke="#C6A46A" strokeWidth="1.3" />
      {/* WMM Layer */}
      <rect x="20" y="60" width="280" height="22" fill="#0B493B" fillOpacity="0.85" stroke="#B9B9B1" strokeWidth="1" />
      {/* GSB Layer */}
      <rect x="20" y="82" width="280" height="22" fill="#24302B" stroke="#B9B9B1" strokeWidth="1" />
      {/* Compacted subgrade */}
      <rect x="20" y="104" width="280" height="20" fill="#1C2521" stroke="#B9B9B1" strokeWidth="0.8" strokeDasharray="3 3" />
      <text x="160" y="53" textAnchor="middle" fill="#F7F5EF" fontSize="9.5" fontFamily="sans-serif">CC / Bituminous Wearing Course (Cambered)</text>
      <text x="160" y="74" textAnchor="middle" fill="#F7F5EF" fontSize="9.5" fontFamily="sans-serif">Wet Mix Macadam (WMM)</text>
      <text x="160" y="96" textAnchor="middle" fill="#B9B9B1" fontSize="9.5" fontFamily="sans-serif">Granular Sub-Base (GSB) &amp; Compacted Subgrade</text>
    </svg>
  );
}

function FalseCeilingDiagram() {
  return (
    <svg viewBox="0 0 320 140" className="w-full h-28" fill="none">
      {/* Structural soffit */}
      <rect x="20" y="16" width="280" height="14" fill="#2A3530" stroke="#B9B9B1" strokeWidth="1" />
      {/* Suspension rods */}
      <line x1="70" y1="30" x2="70" y2="76" stroke="#C6A46A" strokeWidth="1.5" />
      <line x1="160" y1="30" x2="160" y2="76" stroke="#C6A46A" strokeWidth="1.5" />
      <line x1="250" y1="30" x2="250" y2="76" stroke="#C6A46A" strokeWidth="1.5" />
      {/* Concealed AC / service duct */}
      <rect x="96" y="40" width="52" height="22" rx="2" fill="#0B493B" stroke="#F7F5EF" strokeWidth="1" />
      {/* Suspended grid & boards */}
      <rect x="20" y="76" width="280" height="14" fill="#F7F5EF" fillOpacity="0.92" />
      {/* Recessed LED strip */}
      <rect x="122" y="85" width="76" height="5" fill="#C6A46A" />
      <text x="122" y="54" textAnchor="middle" fill="#F7F5EF" fontSize="8.5" fontFamily="sans-serif">Services</text>
      <text x="160" y="112" textAnchor="middle" fill="#B9B9B1" fontSize="9.5" fontFamily="sans-serif">Laser-Levelled GI Grid · Gypsum / Acoustic Panels · Recessed LED</text>
    </svg>
  );
}

function DefaultArchitecturalDiagram() {
  return (
    <svg viewBox="0 0 320 140" className="w-full h-28" fill="none">
      <rect x="40" y="24" width="240" height="92" stroke="#C6A46A" strokeWidth="1.2" />
      <line x1="40" y1="70" x2="280" y2="70" stroke="#B9B9B1" strokeWidth="0.8" strokeDasharray="4 4" />
      <line x1="160" y1="24" x2="160" y2="116" stroke="#B9B9B1" strokeWidth="0.8" strokeDasharray="4 4" />
    </svg>
  );
}
