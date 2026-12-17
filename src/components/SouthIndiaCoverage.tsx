import React, { useState } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { SOUTH_INDIA_CLUSTERS, type Lang, type RegionalCluster } from '../data/siteData';

interface SouthIndiaCoverageProps {
  onSelectCity: (city: string) => void;
  compact?: boolean;
  lang?: Lang;
}

export function SouthIndiaCoverage({
  onSelectCity,
  compact = false,
  lang = 'en',
}: SouthIndiaCoverageProps) {
  const [selectedId, setSelectedId] = useState<string>(SOUTH_INDIA_CLUSTERS[0].id);

  const activeCluster: RegionalCluster =
    SOUTH_INDIA_CLUSTERS.find((c) => c.id === selectedId) || SOUTH_INDIA_CLUSTERS[0];

  const isTa = lang === 'ta';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
      {/* Luxury Interactive South India Regional Corridor Map */}
      <div className="lg:col-span-5 bg-[#202724] text-[#F7F5EF] p-6 sm:p-8 rounded-sm border border-[#B9B9B1]/25 flex flex-col justify-between shadow-lg">
        <div>
          <p className="text-xs font-semibold text-[#C6A46A] mb-1">
            {isTa ? 'செயல்பாட்டு வரைபடம்' : 'Interactive Coverage View'}
          </p>
          <h3 className="text-xl font-bold text-[#F7F5EF]">
            {isTa ? 'தென்னிந்திய திட்ட மண்டலங்கள்' : 'South India Project Corridors'}
          </h3>
          <p className="text-sm text-[#F7F5EF]/75 mt-1.5 leading-relaxed">
            {isTa
              ? 'பகுதி வாரியான நகரங்கள் மற்றும் குழுவின் இருப்பை அறிய வரைபடம் அல்லது பட்டியலில் தேர்ந்தெடுக்கவும்.'
              : 'Select a regional belt on the map or list to view key commercial hubs served across South India.'}
          </p>
        </div>

        <div className="my-6 flex items-center justify-center">
          <svg
            viewBox="0 0 340 400"
            className="w-full max-w-[300px] h-auto"
            role="img"
            aria-label="Stylised map of South India showing five commercial engineering corridors: Hyderabad, Bengaluru, Chennai, Coimbatore-Salem, and Kochi-Madurai"
          >
            {/* Clean architectural geometric silhouette of Peninsular South India */}
            <path
              d="M72 48 L184 36 L266 56 L296 98 L254 156 L248 214 L224 274 L176 364 L144 374 L108 320 L80 250 L60 162 Z"
              fill="#0B493B"
              fillOpacity="0.48"
              stroke="#C6A46A"
              strokeOpacity="0.7"
              strokeWidth="1.8"
            />

            {/* Corridor connections from Chennai headquarters */}
            {SOUTH_INDIA_CLUSTERS.filter((c) => c.id !== 'chennai').map((cluster) => {
              const chennai = SOUTH_INDIA_CLUSTERS[0];
              const isSelected = cluster.id === selectedId;
              return (
                <line
                  key={`line-${cluster.id}`}
                  x1={chennai.mapCoords.x}
                  y1={chennai.mapCoords.y}
                  x2={cluster.mapCoords.x}
                  y2={cluster.mapCoords.y}
                  stroke={isSelected ? '#C6A46A' : '#B9B9B1'}
                  strokeOpacity={isSelected ? 0.95 : 0.35}
                  strokeWidth={isSelected ? 2.2 : 1.1}
                  strokeDasharray="4 4"
                />
              );
            })}

            {/* Interactive Corridor Nodes */}
            {SOUTH_INDIA_CLUSTERS.map((cluster) => {
              const isSelected = cluster.id === selectedId;
              const labelX =
                cluster.id === 'chennai'
                  ? cluster.mapCoords.x + 12
                  : cluster.id === 'bengaluru'
                    ? cluster.mapCoords.x - 12
                    : cluster.mapCoords.x + 12;
              const anchor = cluster.id === 'bengaluru' ? 'end' : 'start';

              return (
                <g
                  key={cluster.id}
                  onClick={() => setSelectedId(cluster.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${cluster.name}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(cluster.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {isSelected && (
                    <circle
                      cx={cluster.mapCoords.x}
                      cy={cluster.mapCoords.y}
                      r="18"
                      fill="#C6A46A"
                      fillOpacity="0.22"
                    />
                  )}
                  <circle
                    cx={cluster.mapCoords.x}
                    cy={cluster.mapCoords.y}
                    r={isSelected ? 9 : 7}
                    fill={isSelected ? '#C6A46A' : '#F7F5EF'}
                    stroke="#202724"
                    strokeWidth="2"
                  />
                  <text
                    x={labelX}
                    y={cluster.mapCoords.y + 4}
                    textAnchor={anchor}
                    fill={isSelected ? '#C6A46A' : '#F7F5EF'}
                    fontSize="11.5"
                    fontWeight={isSelected ? '700' : '500'}
                    fontFamily="Manrope, sans-serif"
                  >
                    {cluster.cities[0]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="border-t border-white/15 pt-4 text-xs text-[#F7F5EF]/80 leading-relaxed">
          {isTa
            ? 'தலைமை அலுவலகம்: சென்னை. திட்ட அளவு மற்றும் கால அட்டவணையைப் பொறுத்து தென்னிந்தியா முழுவதும் எங்கள் பொறியியல் குழுக்கள் பணியாற்றுகின்றன.'
            : 'Headquartered in Chennai. Dedicated engineering teams mobilise across South India based on commercial project scope and schedule.'}
        </div>
      </div>

      {/* Corridor Selector Cards & Detail Panel */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SOUTH_INDIA_CLUSTERS.map((cluster) => {
            const active = cluster.id === selectedId;
            return (
              <button
                key={cluster.id}
                type="button"
                onClick={() => setSelectedId(cluster.id)}
                className={`text-left p-4 rounded-sm border transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-[#0B493B] text-[#F7F5EF] border-[#0B493B]'
                    : 'bg-white text-[#202724] border-[#B9B9B1]/70 hover:border-[#0B493B]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-base">
                    {isTa ? cluster.nameTa : cluster.name}
                  </span>
                  <MapPin
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-[#C6A46A]' : 'text-[#0B493B]'
                    }`}
                  />
                </div>
                <p
                  className={`text-xs mt-1.5 leading-relaxed ${
                    active ? 'text-[#F7F5EF]/85' : 'text-[#454F4B]'
                  }`}
                >
                  {cluster.cities.join(' · ')}
                </p>
              </button>
            );
          })}

          <div className="p-4 rounded-sm border border-[#B9B9B1]/70 bg-[#EFECE3] text-[#202724] flex flex-col justify-between">
            <div>
              <span className="font-display font-bold text-base">
                {isTa ? 'பிற தென்னிந்திய நகரங்கள்' : 'Other South India Cities'}
              </span>
              <p className="text-xs text-[#454F4B] mt-1.5 leading-relaxed">
                {isTa
                  ? 'தென்னிந்தியாவின் பிற தொழில் மற்றும் வணிக நகரங்களிலும் திட்ட அளவைப் பொறுத்து சேவை வழங்குகிறோம்.'
                  : 'Commercial and industrial projects across other South India cities are considered subject to project scope and schedule.'}
              </p>
            </div>
          </div>
        </div>

        {/* Selected Corridor Detail Card */}
        <div className="bg-white border border-[#B9B9B1]/70 rounded-sm p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#B9B9B1]/40">
            <div>
              <span className="text-xs font-semibold text-[#9E7D45]">
                {isTa ? activeCluster.beltTa : activeCluster.belt}
              </span>
              <h3 className="text-lg font-bold text-[#202724] mt-0.5">
                {isTa ? activeCluster.nameTa : activeCluster.name}
              </h3>
            </div>
            <span className="text-xs text-[#454F4B]">
              {activeCluster.cities.length} {isTa ? 'முக்கிய நகரங்கள்' : 'Primary Hubs'}
            </span>
          </div>

          <p className="text-sm text-[#454F4B] mt-3 leading-relaxed">
            {isTa ? activeCluster.noteTa : activeCluster.note}
          </p>

          <div className="mt-4 text-sm text-[#202724]">
            <span className="font-semibold">{isTa ? 'முக்கிய இடங்கள்: ' : 'Key hubs: '}</span>
            <span className="text-[#454F4B]">{activeCluster.cities.join(', ')}</span>
          </div>

          {!compact && (
            <div className="mt-5 pt-4 border-t border-[#B9B9B1]/35 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#454F4B]">
                {isTa
                  ? 'சேவை இருப்பை உறுதிசெய்ய உங்கள் நகரத்தைத் தேர்ந்தெடுக்கவும்.'
                  : 'Select this hub to prefill your city in the enquiry form.'}
              </span>
              <button
                type="button"
                onClick={() => onSelectCity(activeCluster.cities[0])}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#F7F5EF] bg-[#0B493B] hover:bg-[#07352B] rounded-sm transition-colors whitespace-nowrap cursor-pointer min-h-[42px]"
              >
                <span>{isTa ? 'விசாரணை சமர்ப்பிக்கவும்' : 'Submit An Enquiry'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
