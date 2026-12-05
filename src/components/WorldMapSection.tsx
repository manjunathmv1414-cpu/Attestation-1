import { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import {
  BANGALORE_COORDS,
  DESTINATION_COUNTRIES,
  type CountryRegion,
  type DestinationCountry,
} from '../data/consularData';

interface WorldMapSectionProps {
  onEnquireCountry: (countryName: string) => void;
}

type RegionFilter = 'all' | CountryRegion;

const REGION_FILTERS: { id: RegionFilter; label: string }[] = [
  { id: 'all', label: 'All 15 Countries' },
  { id: 'middle-east', label: 'Middle East (GCC)' },
  { id: 'europe', label: 'Europe' },
  { id: 'americas-oceania', label: 'Americas & Oceania' },
];

// Build a graceful curved quadratic arc from Bengaluru to the destination point
function buildConsularArc(targetX: number, targetY: number): string {
  const sx = BANGALORE_COORDS.x;
  const sy = BANGALORE_COORDS.y;
  const midX = (sx + targetX) / 2;
  const dx = Math.abs(targetX - sx);
  const lift = Math.min(130, Math.max(38, dx * 0.28));
  const midY = Math.min(sy, targetY) - lift;
  return `M ${sx} ${sy} Q ${midX} ${midY} ${targetX} ${targetY}`;
}

export function WorldMapSection({ onEnquireCountry }: WorldMapSectionProps) {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');
  const [selectedId, setSelectedId] = useState<string>('uae');

  const visibleCountries = useMemo(() => {
    if (regionFilter === 'all') return DESTINATION_COUNTRIES;
    return DESTINATION_COUNTRIES.filter((c) => c.region === regionFilter);
  }, [regionFilter]);

  const selectedCountry: DestinationCountry =
    DESTINATION_COUNTRIES.find((c) => c.id === selectedId) ?? DESTINATION_COUNTRIES[0];

  const handleRegionChange = (nextRegion: RegionFilter) => {
    setRegionFilter(nextRegion);
    if (nextRegion !== 'all') {
      const firstInRegion = DESTINATION_COUNTRIES.find((c) => c.region === nextRegion);
      if (firstInRegion) setSelectedId(firstInRegion.id);
    }
  };

  const arcPath = buildConsularArc(selectedCountry.mapX, selectedCountry.mapY);

  return (
    <section
      id="destinations"
      className="py-20 lg:py-28 bg-white border-b border-[#293241]/8"
      aria-labelledby="destinations-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Region Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#3D5A80] mb-3">
              Explore Services by Destination Country
            </p>
            <h2
              id="destinations-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#293241] leading-[1.12] tracking-tight"
            >
              Where Are You Planning to Go?
            </h2>
            <p className="text-base text-[#293241]/72 mt-3 leading-relaxed">
              Authentication rules vary significantly by treaty membership and foreign ministry
              protocol. Select a destination below to review the applicable pathway.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter destinations by region"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-lg bg-[#F4F7FA] border border-[#293241]/10 self-start lg:self-end"
          >
            {REGION_FILTERS.map((region) => {
              const active = region.id === regionFilter;
              return (
                <button
                  key={region.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleRegionChange(region.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EE6C4D] ${
                    active
                      ? 'bg-[#293241] text-white'
                      : 'text-[#293241]/75 hover:text-[#293241] hover:bg-white'
                  }`}
                >
                  {region.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Atlas + Destination Brief Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive World Map Canvas */}
          <div className="lg:col-span-7 bg-[#293241] rounded-xl p-5 sm:p-7 flex flex-col justify-between overflow-hidden relative">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10 text-xs text-[#98C1D9]">
              <span className="font-medium text-white">
                Consular Corridors from Bengaluru, India
              </span>
              <span className="font-mono tabular-nums">
                {selectedCountry.name} · {selectedCountry.pathwayType}
              </span>
            </div>

            {/* Clean Equirectangular Editorial SVG World Map */}
            <div className="relative my-4">
              <svg
                viewBox="0 0 1000 500"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Interactive world map of supported attestation and apostille destinations"
              >
                {/* Subtle Latitude / Longitude Graticule */}
                <g stroke="#98C1D9" strokeOpacity="0.12" strokeWidth="0.75">
                  <line x1="0" y1="125" x2="1000" y2="125" />
                  <line x1="0" y1="250" x2="1000" y2="250" strokeDasharray="3 4" />
                  <line x1="0" y1="375" x2="1000" y2="375" />
                  <line x1="250" y1="0" x2="250" y2="500" />
                  <line x1="500" y1="0" x2="500" y2="500" />
                  <line x1="750" y1="0" x2="750" y2="500" />
                </g>

                {/* Simplified Architectural Continent Silhouettes */}
                <g fill="#3D5A80" fillOpacity="0.52" stroke="#98C1D9" strokeOpacity="0.35" strokeWidth="1">
                  {/* North America */}
                  <path d="M 78 65 L 145 50 L 245 52 L 325 78 L 315 112 L 265 135 L 258 168 L 222 192 L 204 214 L 184 198 L 165 170 L 146 135 L 118 112 L 88 92 Z" />
                  {/* Greenland */}
                  <path d="M 342 36 L 408 32 L 425 66 L 385 88 L 352 72 Z" />
                  {/* South America */}
                  <path d="M 244 236 L 288 232 L 340 272 L 354 316 L 322 372 L 292 426 L 270 434 L 258 378 L 246 312 L 234 268 Z" />
                  {/* Europe */}
                  <path d="M 476 146 L 478 124 L 494 114 L 486 98 L 502 88 L 520 96 L 534 74 L 568 62 L 598 76 L 596 112 L 574 134 L 552 146 L 534 150 L 514 142 L 492 152 Z" />
                  {/* UK & Ireland */}
                  <path d="M 484 96 L 496 92 L 500 108 L 488 112 Z" />
                  {/* Africa */}
                  <path d="M 472 170 L 538 164 L 584 180 L 610 218 L 626 248 L 604 294 L 578 358 L 548 372 L 522 328 L 510 278 L 472 252 L 456 210 Z" />
                  {/* Arabian Peninsula & Middle East */}
                  <path d="M 594 152 L 642 156 L 672 184 L 656 212 L 616 206 L 598 182 Z" />
                  {/* Asia (incl. India Subcontinent) */}
                  <path d="M 596 74 L 710 58 L 832 64 L 912 84 L 892 126 L 856 154 L 836 196 L 798 228 L 764 218 L 738 202 L 718 236 L 696 204 L 672 186 L 656 156 L 618 148 L 596 116 Z" />
                  {/* Southeast Asia Islands */}
                  <path d="M 792 254 L 834 258 L 856 270 L 826 276 L 790 268 Z" />
                  {/* Japan */}
                  <path d="M 880 132 L 896 124 L 902 152 L 886 158 Z" />
                  {/* Australia */}
                  <path d="M 812 296 L 876 286 L 912 316 L 904 358 L 858 364 L 816 346 L 806 318 Z" />
                  {/* New Zealand */}
                  <path d="M 940 374 L 958 362 L 962 384 L 946 396 Z" />
                </g>

                {/* Animated Geodesic Arc from Bengaluru to Selected Country */}
                <motion.path
                  key={selectedCountry.id}
                  d={arcPath}
                  fill="none"
                  stroke="#EE6C4D"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                />
                <path
                  d={arcPath}
                  fill="none"
                  stroke="#E0FBFC"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                  className="animate-dash-flow"
                />

                {/* Origin Marker: Bengaluru, India */}
                <g>
                  <circle
                    cx={BANGALORE_COORDS.x}
                    cy={BANGALORE_COORDS.y}
                    r="8"
                    fill="#E0FBFC"
                    fillOpacity="0.22"
                  />
                  <circle
                    cx={BANGALORE_COORDS.x}
                    cy={BANGALORE_COORDS.y}
                    r="4.2"
                    fill="#E0FBFC"
                    stroke="#293241"
                    strokeWidth="1.5"
                  />
                  <text
                    x={BANGALORE_COORDS.x + 10}
                    y={BANGALORE_COORDS.y + 15}
                    fill="#E0FBFC"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Bengaluru
                  </text>
                </g>

                {/* Destination Markers */}
                {visibleCountries.map((country) => {
                  const isSelected = country.id === selectedCountry.id;
                  return (
                    <g
                      key={country.id}
                      onClick={() => setSelectedId(country.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`View attestation requirements for ${country.name}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(country.id);
                        }
                      }}
                    >
                      {/* Larger transparent hit target for effortless clicking */}
                      <circle cx={country.mapX} cy={country.mapY} r="13" fill="transparent" />

                      {isSelected && (
                        <motion.circle
                          cx={country.mapX}
                          cy={country.mapY}
                          r="12"
                          fill="none"
                          stroke="#EE6C4D"
                          strokeWidth="1.5"
                          initial={{ scale: 0.6, opacity: 0.9 }}
                          animate={{ scale: 1.45, opacity: 0 }}
                          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                          style={{ originX: `${country.mapX}px`, originY: `${country.mapY}px` }}
                        />
                      )}

                      <circle
                        cx={country.mapX}
                        cy={country.mapY}
                        r={isSelected ? 6 : 4.2}
                        fill={isSelected ? '#EE6C4D' : '#98C1D9'}
                        stroke="#293241"
                        strokeWidth="1.5"
                      />

                      {isSelected && (
                        <g transform={`translate(${country.mapX}, ${country.mapY - 14})`}>
                          <rect
                            x="-56"
                            y="-18"
                            width="112"
                            height="22"
                            rx="4"
                            fill="#FFFFFF"
                          />
                          <text
                            x="0"
                            y="-4"
                            textAnchor="middle"
                            fill="#293241"
                            fontSize="11"
                            fontWeight="600"
                            fontFamily="Plus Jakarta Sans, sans-serif"
                          >
                            {country.name}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Direct Clickable Country Index Below Map (for crisp accessibility on tight regions) */}
            <div className="pt-4 border-t border-white/10">
              <div className="flex flex-wrap gap-2">
                {visibleCountries.map((country) => {
                  const active = country.id === selectedCountry.id;
                  return (
                    <button
                      key={country.id}
                      type="button"
                      onClick={() => setSelectedId(country.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#EE6C4D] ${
                        active
                          ? 'bg-[#EE6C4D] text-white'
                          : 'bg-white/8 text-white/80 hover:bg-white/16 hover:text-white'
                      }`}
                    >
                      {country.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Destination Requirements Information Panel */}
          <div className="lg:col-span-5 bg-[#F7FAFC] rounded-xl border border-[#293241]/12 p-6 sm:p-8 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCountry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="pb-5 border-b border-[#293241]/10">
                  <div className="flex items-center gap-2 text-xs text-[#3D5A80] font-medium mb-2">
                    <MapPin className="w-3.5 h-3.5 text-[#EE6C4D]" aria-hidden="true" />
                    <span>{selectedCountry.regionLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#293241]">
                      {selectedCountry.pathwayType}
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl font-semibold text-[#293241]">
                    {selectedCountry.name}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#293241]/80 leading-relaxed">
                  {selectedCountry.summary}
                </p>

                <div>
                  <p className="text-xs font-semibold text-[#3D5A80] mb-3">
                    Typical Authentication Sequence
                  </p>
                  <ol className="space-y-2.5">
                    {selectedCountry.processChain.map((stage, i) => (
                      <li
                        key={stage}
                        className="flex items-start gap-3 text-sm text-[#293241]/90"
                      >
                        <span className="font-mono tabular-nums text-xs font-semibold text-[#3D5A80] mt-0.5">
                          0{i + 1}
                        </span>
                        <span>{stage}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="p-4 rounded-lg bg-[#E0FBFC]/55 border border-[#98C1D9]/45">
                  <p className="text-xs font-semibold text-[#293241] mb-1">
                    Country-Specific Note
                  </p>
                  <p className="text-xs sm:text-sm text-[#293241]/80 leading-relaxed">
                    {selectedCountry.keyNote}
                  </p>
                </div>

                <div className="pt-1">
                  <p className="text-xs text-[#293241]/60">
                    Common filings:{' '}
                    <span className="text-[#293241]/85 font-medium">
                      {selectedCountry.commonUses.join(' · ')}
                    </span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-6 mt-6 border-t border-[#293241]/10">
              <button
                type="button"
                onClick={() => onEnquireCountry(selectedCountry.name)}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-white bg-[#EE6C4D] hover:bg-[#D95B3D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Enquire for {selectedCountry.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-[#293241]/60 text-center mt-2.5">
                Requirements depend on document category and current embassy/ministry rules.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
