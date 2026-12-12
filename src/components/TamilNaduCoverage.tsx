import React, { useState } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { TAMIL_NADU_CLUSTERS, type RegionalCluster } from '../data/siteData';

interface TamilNaduCoverageProps {
  onSelectDistrict: (district: string) => void;
  compact?: boolean;
}

export function TamilNaduCoverage({ onSelectDistrict, compact = false }: TamilNaduCoverageProps) {
  const [selectedId, setSelectedId] = useState<string>(TAMIL_NADU_CLUSTERS[0].id);

  const activeCluster: RegionalCluster =
    TAMIL_NADU_CLUSTERS.find((c) => c.id === selectedId) || TAMIL_NADU_CLUSTERS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
      {/* Lightweight Accessible Interactive SVG Map of Tamil Nadu Regional Clusters */}
      <div className="lg:col-span-5 bg-[#202724] text-[#F7F5EF] p-6 sm:p-8 rounded-sm border border-[#B9B9B1]/20 flex flex-col justify-between">
        <div>
          <p className="text-xs font-medium text-[#C6A46A] mb-1">
            Interactive Coverage View
          </p>
          <h3 className="text-xl font-bold text-[#F7F5EF]">
            Tamil Nadu Project Corridors
          </h3>
          <p className="text-sm text-[#F7F5EF]/75 mt-1.5 leading-relaxed">
            Select a regional belt on the map or list to view districts served and check team availability.
          </p>
        </div>

        <div className="my-6 flex items-center justify-center">
          <svg
            viewBox="0 0 320 400"
            className="w-full max-w-[280px] h-auto"
            role="img"
            aria-label="Stylised map of Tamil Nadu showing five commercial engineering service belts: Chennai, Salem-Erode, Coimbatore, Trichy, and Madurai"
          >
            {/* Simplified clean geometric silhouette of Tamil Nadu */}
            <path
              d="M160 28 L268 42 L264 98 L244 134 L240 198 L234 252 L192 292 L176 346 L146 376 L112 362 L114 316 L90 278 L66 226 L56 178 L88 144 L106 94 L144 58 Z"
              fill="#0B493B"
              fillOpacity="0.45"
              stroke="#C6A46A"
              strokeOpacity="0.65"
              strokeWidth="1.8"
            />

            {/* Connecting corridor lines from Chennai head office */}
            {TAMIL_NADU_CLUSTERS.filter((c) => c.id !== 'chennai').map((cluster) => {
              const chennai = TAMIL_NADU_CLUSTERS[0];
              const isSelected = cluster.id === selectedId;
              return (
                <line
                  key={`line-${cluster.id}`}
                  x1={chennai.mapCoords.x}
                  y1={chennai.mapCoords.y}
                  x2={cluster.mapCoords.x}
                  y2={cluster.mapCoords.y}
                  stroke={isSelected ? '#C6A46A' : '#B9B9B1'}
                  strokeOpacity={isSelected ? 0.9 : 0.35}
                  strokeWidth={isSelected ? 2 : 1}
                  strokeDasharray="4 4"
                />
              );
            })}

            {/* Interactive Cluster Nodes */}
            {TAMIL_NADU_CLUSTERS.map((cluster) => {
              const isSelected = cluster.id === selectedId;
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
                      r="17"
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
                    x={cluster.mapCoords.x + (cluster.id === 'chennai' ? -10 : 12)}
                    y={cluster.mapCoords.y + (cluster.id === 'chennai' ? -14 : 4)}
                    textAnchor={cluster.id === 'chennai' ? 'end' : 'start'}
                    fill={isSelected ? '#C6A46A' : '#F7F5EF'}
                    fontSize="11"
                    fontWeight={isSelected ? '700' : '500'}
                    fontFamily="Manrope, sans-serif"
                  >
                    {cluster.districts[0].split(' ')[0]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="border-t border-white/15 pt-4 text-xs text-[#F7F5EF]/80 leading-relaxed">
          Head office in <strong className="text-[#F7F5EF]">Chennai, Tamil Nadu</strong>. We do not claim a separate local branch in every district—regional engineering teams mobilise based on project scope and schedule.
        </div>
      </div>

      {/* Plain-Text Accessible Cluster Selector & District Breakdown */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TAMIL_NADU_CLUSTERS.map((cluster) => {
            const active = cluster.id === selectedId;
            return (
              <button
                key={cluster.id}
                type="button"
                onClick={() => setSelectedId(cluster.id)}
                className={`text-left p-4 rounded-sm border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B493B] text-[#F7F5EF] border-[#0B493B]'
                    : 'bg-white text-[#202724] border-[#B9B9B1]/70 hover:border-[#0B493B]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-base">
                    {cluster.name}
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
                  {cluster.districts.join(' · ')}
                </p>
              </button>
            );
          })}

          {/* Other Districts Honest Policy Tile */}
          <div className="p-4 rounded-sm border border-[#B9B9B1]/70 bg-[#EFECE3] text-[#202724] flex flex-col justify-between">
            <div>
              <span className="font-display font-bold text-base">
                Other Tamil Nadu Districts
              </span>
              <p className="text-xs text-[#454F4B] mt-1.5 leading-relaxed">
                Commercial and industrial projects in other districts are considered subject to project scope, area and team availability.
              </p>
            </div>
          </div>
        </div>

        {/* Selected Corridor Detail Panel */}
        <div className="bg-white border border-[#B9B9B1]/70 rounded-sm p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#B9B9B1]/40">
            <div>
              <span className="text-xs font-semibold text-[#9E7D45]">
                {activeCluster.belt}
              </span>
              <h3 className="text-lg font-bold text-[#202724] mt-0.5">
                {activeCluster.name}
              </h3>
            </div>
            <span className="text-xs text-[#454F4B]">
              {activeCluster.districts.length} Primary Districts
            </span>
          </div>

          <p className="text-sm text-[#454F4B] mt-3 leading-relaxed">
            {activeCluster.note}
          </p>

          <div className="mt-4 text-sm text-[#202724]">
            <span className="font-semibold">Key locations: </span>
            <span className="text-[#454F4B]">{activeCluster.districts.join(', ')}</span>
          </div>

          {!compact && (
            <div className="mt-5 pt-4 border-t border-[#B9B9B1]/35 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#454F4B]">
                Share your site location so we can confirm service availability and schedule.
              </span>
              <button
                type="button"
                onClick={() => onSelectDistrict(activeCluster.districts[0])}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#F7F5EF] bg-[#0B493B] hover:bg-[#07352B] rounded-sm transition-colors whitespace-nowrap cursor-pointer min-h-[42px]"
              >
                <span>Check Service Availability</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
