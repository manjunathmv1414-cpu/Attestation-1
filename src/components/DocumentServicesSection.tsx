import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, X, Check } from 'lucide-react';
import {
  DOCUMENT_CATEGORIES,
  type DocumentCategory,
  type DocumentCategoryId,
} from '../data/consularData';
import { ResilientImage } from './ResilientImage';

interface DocumentServicesSectionProps {
  activeCategory: DocumentCategoryId;
  onSelectCategory: (id: DocumentCategoryId) => void;
  onStartEnquiry: (category: DocumentCategoryId, note?: string) => void;
}

export function DocumentServicesSection({
  activeCategory,
  onSelectCategory,
  onStartEnquiry,
}: DocumentServicesSectionProps) {
  const [modalCategory, setModalCategory] = useState<DocumentCategory | null>(null);

  const selected =
    DOCUMENT_CATEGORIES.find((c) => c.id === activeCategory) ?? DOCUMENT_CATEGORIES[0];

  useEffect(() => {
    if (!modalCategory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalCategory(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalCategory]);

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-white border-b border-[#293241]/8"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header + Interactive Segmented Document Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#3D5A80] mb-3">
              Interactive Document Explorer
            </p>
            <h2
              id="services-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#293241] leading-[1.12] tracking-tight"
            >
              What Documents Do You Need to Verify?
            </h2>
          </div>

          {/* Functional Segmented Filter Bar */}
          <div
            role="tablist"
            aria-label="Document categories"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1.5 rounded-lg bg-[#F4F7FA] border border-[#293241]/10 self-start lg:self-end"
          >
            {DOCUMENT_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`panel-${category.id}`}
                  onClick={() => onSelectCategory(category.id)}
                  className={`px-4 py-2.5 text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EE6C4D] ${
                    isActive
                      ? 'bg-[#293241] text-white shadow-xs'
                      : 'text-[#293241]/75 hover:text-[#293241] hover:bg-white/70'
                  }`}
                >
                  {category.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Four Visually Distinct Editorial Service Layouts */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            id={`panel-${selected.id}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* LAYOUT 01: EDUCATIONAL — Asymmetric Editorial Monograph Split */}
            {selected.id === 'educational' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div className="lg:col-span-5 relative rounded-xl overflow-hidden min-h-[340px] lg:min-h-[480px] border border-[#293241]/10">
                  <ResilientImage
                    src={selected.image}
                    alt={selected.imageAlt}
                    fallbackLabel={selected.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#293241]/90 via-[#293241]/55 to-transparent text-white">
                    <p className="text-xs font-mono tabular-nums text-[#E0FBFC]/90 mb-1">
                      01 / Academic Credentials
                    </p>
                    <p className="text-sm leading-relaxed text-white/90">
                      State HRD · SDM · MEA Apostille · Foreign Embassy Legalization
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between py-2">
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#293241] mb-3">
                        {selected.title}
                      </h3>
                      <p className="text-base text-[#3D5A80] font-medium mb-4">
                        {selected.subtitle}
                      </p>
                      <p className="text-base text-[#293241]/78 leading-relaxed max-w-2xl">
                        {selected.summary}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-[#293241]/10">
                      <p className="text-xs font-semibold text-[#3D5A80] mb-4">
                        Eligible Academic Records
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
                        {selected.documents.map((doc, idx) => (
                          <li
                            key={doc}
                            className="flex items-baseline gap-3 pb-3 border-b border-[#293241]/8"
                          >
                            <span className="font-mono tabular-nums text-xs text-[#3D5A80]">
                              0{idx + 1}
                            </span>
                            <span className="text-base font-medium text-[#293241]">{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-sm text-[#293241]/70 leading-relaxed">
                      {selected.advisoryNote}
                    </p>
                  </div>

                  <div className="pt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setModalCategory(selected)}
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#EE6C4D] hover:bg-[#D95B3D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{selected.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onStartEnquiry(
                          'educational',
                          'Educational document attestation / apostille enquiry'
                        )
                      }
                      className="px-5 py-3.5 text-sm font-semibold text-[#3D5A80] hover:text-[#293241] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      Get Quote for Degrees
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* LAYOUT 02: PERSONAL — Soft Ice Blue Architectural Dossier Diptych */}
            {selected.id === 'personal' && (
              <div className="rounded-xl bg-[#E0FBFC]/45 border border-[#98C1D9]/45 p-6 sm:p-10 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
                    <div className="space-y-4">
                      <p className="text-xs font-mono tabular-nums text-[#3D5A80]">
                        02 / Civil &amp; Family Documentation
                      </p>
                      <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#293241]">
                        {selected.title}
                      </h3>
                      <p className="text-base text-[#293241]/80 leading-relaxed max-w-xl">
                        {selected.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#293241]/12">
                      <div>
                        <p className="text-xs font-semibold text-[#3D5A80] mb-3">
                          Documents Covered
                        </p>
                        <ul className="space-y-2.5">
                          {selected.documents.map((doc) => (
                            <li
                              key={doc}
                              className="text-sm font-medium text-[#293241] flex items-center gap-2.5"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#3D5A80] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col justify-between">
                        <div>
                          <p className="text-xs font-semibold text-[#3D5A80] mb-3">
                            Pre-Filing Verification Focus
                          </p>
                          <p className="text-sm text-[#293241]/78 leading-relaxed">
                            {selected.advisoryNote}
                          </p>
                        </div>
                        <p className="text-xs text-[#3D5A80] mt-4">
                          Notary · State Home Dept / SDM · MEA · Embassy
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => setModalCategory(selected)}
                        className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#EE6C4D] hover:bg-[#D95B3D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{selected.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onStartEnquiry(
                            'personal',
                            'Personal certificate (Birth / Marriage / Affidavit) attestation enquiry'
                          )
                        }
                        className="px-5 py-3.5 text-sm font-semibold text-[#293241] hover:text-[#3D5A80] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                      >
                        Request Personal Quote
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-lg overflow-hidden min-h-[340px] lg:min-h-[460px] border border-[#293241]/10 bg-white">
                    <ResilientImage
                      src={selected.image}
                      alt={selected.imageAlt}
                      fallbackLabel={selected.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* LAYOUT 03: COMMERCIAL — Deep Charcoal Navy Corporate Trade Ledger */}
            {selected.id === 'commercial' && (
              <div className="rounded-xl bg-[#293241] text-white overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between space-y-8">
                    <div className="space-y-4">
                      <p className="text-xs font-mono tabular-nums text-[#98C1D9]">
                        03 / Corporate &amp; Export Legalization
                      </p>
                      <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
                        {selected.title}
                      </h3>
                      <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                        {selected.summary}
                      </p>
                    </div>

                    <div className="border-t border-white/15 pt-6 space-y-3">
                      <p className="text-xs font-semibold text-[#98C1D9]">
                        Commercial Instrument Scope
                      </p>
                      <div className="divide-y divide-white/10">
                        {selected.documents.map((doc, idx) => (
                          <div
                            key={doc}
                            className="py-2.5 flex items-center justify-between text-sm"
                          >
                            <span className="font-medium text-white">{doc}</span>
                            <span className="font-mono tabular-nums text-xs text-[#98C1D9]">
                              Chamber → MEA
                              {idx < 2 ? ' → Embassy' : ' / Apostille'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => setModalCategory(selected)}
                        className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#EE6C4D] hover:bg-[#D95B3D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{selected.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onStartEnquiry(
                            'commercial',
                            'Commercial / Export document attestation enquiry'
                          )
                        }
                        className="px-4 py-3.5 text-sm font-medium text-[#E0FBFC] hover:text-white underline underline-offset-4 cursor-pointer whitespace-nowrap"
                      >
                        Corporate Desk Enquiry
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[500px]">
                    <ResilientImage
                      src={selected.image}
                      alt={selected.imageAlt}
                      fallbackLabel={selected.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#293241]/90 via-[#293241]/40 to-transparent">
                      <p className="text-xs text-[#E0FBFC]/90 leading-relaxed max-w-md">
                        {selected.advisoryNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* LAYOUT 04: PCC — Precision 3-Column Immigration & Employment Brief */}
            {selected.id === 'pcc' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-t border-b border-[#293241]/12 py-10">
                <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <p className="text-xs font-mono tabular-nums text-[#3D5A80]">
                      04 / Clearance &amp; Background Authentication
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#293241]">
                      {selected.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#293241]/78 leading-relaxed">
                      {selected.summary}
                    </p>
                  </div>

                  <div className="p-5 rounded-lg bg-[#F4F7FA] border border-[#293241]/10">
                    <p className="text-xs font-semibold text-[#3D5A80] mb-1.5">
                      Validity Window Advisory
                    </p>
                    <p className="text-sm text-[#293241]/80 leading-relaxed">
                      {selected.advisoryNote}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-xl overflow-hidden min-h-[300px] border border-[#293241]/10">
                  <ResilientImage
                    src={selected.image}
                    alt={selected.imageAlt}
                    fallbackLabel={selected.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-4 flex flex-col justify-between space-y-6 lg:pl-4">
                  <div>
                    <p className="text-xs font-semibold text-[#3D5A80] mb-4">
                      Supported PCC &amp; Clearance Filings
                    </p>
                    <ul className="space-y-4">
                      {selected.documents.map((doc, idx) => (
                        <li
                          key={doc}
                          className="pb-4 border-b border-[#293241]/10 last:border-b-0"
                        >
                          <p className="font-mono tabular-nums text-xs text-[#3D5A80] mb-1">
                            0{idx + 1}
                          </p>
                          <p className="text-base font-semibold text-[#293241]">{doc}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setModalCategory(selected)}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#EE6C4D] hover:bg-[#D95B3D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{selected.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onStartEnquiry(
                          'pcc',
                          'Police Clearance Certificate (PCC) attestation / apostille enquiry'
                        )
                      }
                      className="w-full py-3 px-4 text-sm font-semibold text-[#3D5A80] border border-[#3D5A80]/30 hover:bg-[#E0FBFC]/40 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Check PCC Timeline &amp; Quote
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Detailed Service Specification Modal */}
      <AnimatePresence>
        {modalCategory && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalCategory(null)}
              className="fixed inset-0 bg-[#293241]/70 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-xl border border-[#293241]/12 p-6 sm:p-8 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#293241]/10">
                <div>
                  <p className="text-xs font-semibold text-[#3D5A80] mb-1">
                    Service Specification
                  </p>
                  <h3
                    id="service-modal-title"
                    className="font-serif text-2xl sm:text-3xl font-semibold text-[#293241]"
                  >
                    {modalCategory.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalCategory(null)}
                  aria-label="Close service details"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#293241]/60 hover:text-[#293241] hover:bg-[#293241]/5 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-6 space-y-6">
                <p className="text-sm sm:text-base text-[#293241]/80 leading-relaxed">
                  {modalCategory.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-semibold text-[#3D5A80] mb-3">
                      Typical Authentication Sequence
                    </h4>
                    <ol className="space-y-2.5">
                      {modalCategory.typicalPathway.map((step, i) => (
                        <li key={step} className="flex items-start gap-2.5 text-sm text-[#293241]/85">
                          <span className="font-mono tabular-nums text-xs font-semibold text-[#3D5A80] mt-0.5">
                            0{i + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-[#3D5A80] mb-3">
                      Common Supporting Papers
                    </h4>
                    <ul className="space-y-2.5">
                      {modalCategory.supportingPapers.map((paper) => (
                        <li
                          key={paper}
                          className="flex items-start gap-2.5 text-sm text-[#293241]/85"
                        >
                          <Check className="w-4 h-4 text-[#3D5A80] shrink-0 mt-0.5" />
                          <span>{paper}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-[#E0FBFC]/45 border border-[#98C1D9]/45 text-sm text-[#293241]/85 leading-relaxed">
                  <span className="font-semibold text-[#293241]">Procedural Note: </span>
                  {modalCategory.advisoryNote}
                </div>
              </div>

              <div className="pt-5 border-t border-[#293241]/10 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setModalCategory(null)}
                  className="px-4 py-2.5 text-sm font-medium text-[#293241]/75 hover:text-[#293241] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const catId = modalCategory.id;
                    const title = modalCategory.title;
                    setModalCategory(null);
                    onStartEnquiry(catId, `Enquiry regarding ${title}`);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#EE6C4D] hover:bg-[#D95B3D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Request Quote for {modalCategory.shortLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
