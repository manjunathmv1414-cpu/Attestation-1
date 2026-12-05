import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, PhoneCall } from 'lucide-react';
import { FAQ_ITEMS } from '../data/consularData';

interface FaqSectionProps {
  onOpenCallback: () => void;
}

export function FaqSection({ onOpenCallback }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-20 lg:py-28 bg-white"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Editorial Left Introduction */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <p className="text-sm font-medium text-[#3D5A80]">Frequently Asked Questions</p>
            <h2
              id="faq-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#293241] leading-[1.14] tracking-tight"
            >
              Clarity Before You Submit Your Originals
            </h2>
            <p className="text-sm sm:text-base text-[#293241]/74 leading-relaxed">
              Accurate answers on MEA Apostille, Embassy Attestation, degree verification, civil
              certificates, and nationwide coordination from our Bengaluru desk.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenCallback}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#293241] border border-[#293241]/20 hover:border-[#3D5A80] hover:bg-[#E0FBFC]/40 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 text-[#3D5A80]" />
                <span>Speak With an Advisor</span>
              </button>
            </div>
          </div>

          {/* Smooth Interactive Accordion Stack */}
          <div className="lg:col-span-8 divide-y divide-[#293241]/12 border-t border-b border-[#293241]/12">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <h3>
                    <button
                      type="button"
                      id={`faq-btn-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => toggle(item.id)}
                      className="w-full py-5 flex items-center justify-between gap-6 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EE6C4D] rounded-md"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono tabular-nums text-xs text-[#3D5A80] shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-base sm:text-lg font-semibold text-[#293241] group-hover:text-[#3D5A80] transition-colors">
                          {item.question}
                        </span>
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-5 h-5 text-[#3D5A80] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#EE6C4D]' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-btn-${item.id}`}
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="pb-6 pl-8 sm:pl-10 pr-6"
                      >
                        <p className="text-sm sm:text-base text-[#293241]/78 leading-relaxed max-w-2xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
