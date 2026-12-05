import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { JOURNEY_STEPS } from '../data/consularData';

interface ProcessJourneySectionProps {
  onStartEnquiry: () => void;
}

export function ProcessJourneySection({ onStartEnquiry }: ProcessJourneySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = JOURNEY_STEPS[activeIndex];
  const progressRatio = (activeIndex + 1) / JOURNEY_STEPS.length;

  const goPrev = () => setActiveIndex((prev) => Math.max(0, prev - 1));
  const goNext = () =>
    setActiveIndex((prev) => Math.min(JOURNEY_STEPS.length - 1, prev + 1));

  return (
    <section
      id="process"
      className="py-20 lg:py-28 bg-[#F7FAFC] border-b border-[#293241]/8"
      aria-labelledby="process-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-[#3D5A80] mb-3">
              The International Document Journey
            </p>
            <h2
              id="process-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#293241] leading-[1.12] tracking-tight"
            >
              From Your Documents to International Recognition
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm text-[#293241]/70 leading-relaxed">
              Seven structured checkpoints ensuring every stamp, seal, and authority signature is
              sequenced accurately.
            </p>
          </div>
        </div>

        {/* Interactive Horizontal Step Rail */}
        <div className="relative mb-10">
          {/* Background & Animated Active Track (desktop) */}
          <div
            className="hidden lg:block absolute top-5 left-0 right-0 h-0.5 bg-[#98C1D9]/45"
            aria-hidden="true"
          >
            <motion.div
              className="h-full bg-[#EE6C4D] origin-left"
              animate={{ scaleX: progressRatio }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Document authentication stages"
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3"
          >
            {JOURNEY_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              return (
                <button
                  key={step.stepNumber}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative text-left pt-2 lg:pt-10 pb-3 px-3 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EE6C4D] ${
                    isActive
                      ? 'bg-white border border-[#293241]/15 shadow-xs'
                      : 'hover:bg-white/70 border border-transparent'
                  }`}
                >
                  {/* Desktop Node Marker on Rail */}
                  <span
                    aria-hidden="true"
                    className={`hidden lg:flex items-center justify-center w-10 h-10 rounded-full text-xs font-mono tabular-nums font-semibold absolute top-0 left-3 transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#EE6C4D] text-white'
                        : isCompleted
                        ? 'bg-[#3D5A80] text-white'
                        : 'bg-white text-[#293241]/70 border border-[#98C1D9]'
                    }`}
                  >
                    {step.stepNumber}
                  </span>

                  <span
                    className={`lg:hidden inline-block font-mono tabular-nums text-xs font-semibold mb-1 ${
                      isActive ? 'text-[#EE6C4D]' : 'text-[#3D5A80]'
                    }`}
                  >
                    {step.stepNumber}
                  </span>

                  <span
                    className={`block text-xs font-semibold leading-snug ${
                      isActive ? 'text-[#293241]' : 'text-[#293241]/75 group-hover:text-[#293241]'
                    }`}
                  >
                    {step.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Inspection Panel + Animated Consular Verification Schematic */}
        <div className="bg-white rounded-xl border border-[#293241]/10 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.stepNumber}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-3 text-xs text-[#3D5A80] font-medium">
                    <span className="font-mono tabular-nums font-semibold text-[#EE6C4D]">
                      Stage {currentStep.stepNumber} of 07
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{currentStep.authority}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#293241] leading-snug">
                    {currentStep.stepNumber}. {currentStep.title}
                  </h3>

                  <p className="text-base text-[#293241]/85 leading-relaxed max-w-xl">
                    {currentStep.description}
                  </p>

                  <p className="text-sm text-[#293241]/68 leading-relaxed max-w-xl pt-2 border-t border-[#293241]/8">
                    {currentStep.detail}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Step Navigation Controls */}
              <div className="pt-8 mt-8 border-t border-[#293241]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={activeIndex === 0}
                    aria-label="Previous step"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-md border border-[#293241]/18 text-[#293241] hover:bg-[#F4F7FA] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={activeIndex === JOURNEY_STEPS.length - 1}
                    aria-label="Next step"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-md bg-[#293241] text-white hover:bg-[#3D5A80] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Next Stage</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onStartEnquiry}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#EE6C4D] hover:text-[#D95B3D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Start Your Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Animated Document Authentication Visual Schematic */}
            <div className="lg:col-span-5 bg-[#293241] text-white p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between text-xs text-[#98C1D9]">
                <span className="font-medium">Document Verification Schematic</span>
                <span className="font-mono tabular-nums">
                  {Math.round(progressRatio * 100)}% Sequence
                </span>
              </div>

              {/* Clean architectural SVG document + animated seals reflecting activeIndex */}
              <div className="my-6 flex items-center justify-center">
                <svg
                  viewBox="0 0 320 220"
                  className="w-full max-w-[300px] h-auto"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Document Sheet */}
                  <rect
                    x="32"
                    y="16"
                    width="184"
                    height="188"
                    rx="6"
                    fill="#FFFFFF"
                    fillOpacity="0.06"
                    stroke="#98C1D9"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  {/* Document Header Lines */}
                  <rect x="52" y="38" width="90" height="6" rx="2" fill="#E0FBFC" fillOpacity="0.8" />
                  <rect x="52" y="54" width="144" height="3.5" rx="1.5" fill="#98C1D9" fillOpacity="0.4" />
                  <rect x="52" y="65" width="128" height="3.5" rx="1.5" fill="#98C1D9" fillOpacity="0.4" />
                  <rect x="52" y="76" width="136" height="3.5" rx="1.5" fill="#98C1D9" fillOpacity="0.35" />

                  {/* Stage-Responsive Stamp Rows */}
                  {/* Stamp 1: Pre-Check / State (Steps >= 3) */}
                  <motion.g
                    animate={{
                      opacity: activeIndex >= 3 ? 1 : 0.22,
                      scale: activeIndex === 3 ? 1.04 : 1,
                    }}
                    transition={{ duration: 0.25 }}
                    style={{ originX: '84px', originY: '132px' }}
                  >
                    <rect
                      x="52"
                      y="108"
                      width="66"
                      height="44"
                      rx="4"
                      stroke={activeIndex >= 3 ? '#98C1D9' : '#FFFFFF'}
                      strokeOpacity={activeIndex >= 3 ? 0.9 : 0.3}
                      strokeWidth="1.2"
                      strokeDasharray={activeIndex >= 3 ? 'none' : '3 3'}
                    />
                    <text
                      x="85"
                      y="128"
                      textAnchor="middle"
                      fill="#E0FBFC"
                      fontSize="8.5"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      STATE /
                    </text>
                    <text
                      x="85"
                      y="140"
                      textAnchor="middle"
                      fill="#E0FBFC"
                      fontSize="8.5"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      CHAMBER
                    </text>
                  </motion.g>

                  {/* Stamp 2: MEA Apostille / Attestation (Steps >= 4) */}
                  <motion.g
                    animate={{
                      opacity: activeIndex >= 4 ? 1 : 0.22,
                      scale: activeIndex === 4 ? 1.05 : 1,
                    }}
                    transition={{ duration: 0.25 }}
                    style={{ originX: '164px', originY: '132px' }}
                  >
                    <rect
                      x="132"
                      y="108"
                      width="66"
                      height="44"
                      rx="4"
                      fill={activeIndex >= 4 ? '#3D5A80' : 'transparent'}
                      fillOpacity={activeIndex >= 4 ? 0.55 : 0}
                      stroke={activeIndex >= 4 ? '#E0FBFC' : '#FFFFFF'}
                      strokeOpacity={activeIndex >= 4 ? 0.95 : 0.3}
                      strokeWidth="1.2"
                      strokeDasharray={activeIndex >= 4 ? 'none' : '3 3'}
                    />
                    <text
                      x="165"
                      y="128"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="8.5"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      MEA
                    </text>
                    <text
                      x="165"
                      y="140"
                      textAnchor="middle"
                      fill="#E0FBFC"
                      fontSize="7.5"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      APOSTILLE
                    </text>
                  </motion.g>

                  {/* Stamp 3: Embassy Circular Diplomatic Seal (Steps >= 5) */}
                  <motion.g
                    animate={{
                      opacity: activeIndex >= 5 ? 1 : 0.22,
                      scale: activeIndex >= 5 ? 1 : 0.94,
                    }}
                    transition={{ duration: 0.28 }}
                    style={{ originX: '248px', originY: '110px' }}
                  >
                    <circle
                      cx="248"
                      cy="110"
                      r="42"
                      fill={activeIndex >= 5 ? '#EE6C4D' : 'transparent'}
                      fillOpacity={activeIndex >= 5 ? 0.16 : 0}
                      stroke={activeIndex >= 5 ? '#EE6C4D' : '#98C1D9'}
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    <circle
                      cx="248"
                      cy="110"
                      r="31"
                      stroke={activeIndex >= 5 ? '#EE6C4D' : '#98C1D9'}
                      strokeOpacity="0.85"
                      strokeWidth="1"
                    />
                    <text
                      x="248"
                      y="107"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="8.5"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      EMBASSY
                    </text>
                    <text
                      x="248"
                      y="120"
                      textAnchor="middle"
                      fill="#E0FBFC"
                      fontSize="7.5"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {activeIndex === 6 ? 'RELEASED' : 'CONSULAR'}
                    </text>
                  </motion.g>

                  {/* Animated connecting dotted path */}
                  <path
                    d="M118 130H132M198 130L208 122"
                    stroke="#EE6C4D"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    className="animate-dash-flow"
                  />

                  {/* Bottom Verification Line */}
                  <rect x="52" y="172" width="146" height="3" rx="1.5" fill="#98C1D9" fillOpacity="0.25" />
                  <motion.rect
                    x="52"
                    y="172"
                    width="146"
                    height="3"
                    rx="1.5"
                    fill="#EE6C4D"
                    animate={{ scaleX: progressRatio }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    style={{ originX: '52px' }}
                  />
                </svg>
              </div>

              <p className="text-xs text-white/70 leading-relaxed border-t border-white/12 pt-4">
                Note: The applicable authentication sequence depends on your document category,
                issuing state, destination country, and current government requirements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
