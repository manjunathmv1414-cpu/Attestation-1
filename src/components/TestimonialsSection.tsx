import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CUSTOMER_STORIES } from '../data/consularData';
import { ResilientImage } from './ResilientImage';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const story = CUSTOMER_STORIES[activeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + CUSTOMER_STORIES.length) % CUSTOMER_STORIES.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % CUSTOMER_STORIES.length);

  return (
    <section
      className="py-20 lg:py-28 bg-[#F7FAFC] border-b border-[#293241]/8"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Story Counter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#3D5A80] mb-3">Customer Experiences</p>
            <h2
              id="testimonials-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#293241] leading-[1.12] tracking-tight"
            >
              Trusted Through Every Document Journey
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="font-mono tabular-nums text-xs text-[#3D5A80]">
              0{activeIndex + 1} / 0{CUSTOMER_STORIES.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous customer experience"
              className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#293241]/18 bg-white text-[#293241] hover:bg-[#293241] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next customer experience"
              className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#293241]/18 bg-white text-[#293241] hover:bg-[#293241] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Asymmetric Editorial Story Presentation */}
        <div className="bg-white rounded-xl border border-[#293241]/10 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Subtle Transitioning Editorial Image */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[420px] bg-[#293241]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={story.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <ResilientImage
                    src={story.image}
                    alt={story.imageAlt}
                    fallbackLabel={story.route}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#293241]/85 via-[#293241]/25 to-transparent"
                    aria-hidden="true"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8 text-white">
                <p className="text-xs font-mono tabular-nums text-[#E0FBFC] mb-1">
                  Corridor · {story.route}
                </p>
                <p className="text-sm font-medium text-white/90">{story.documentScope}</p>
              </div>
            </div>

            {/* Editorial Quotation & Concrete Outcome */}
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={story.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <span
                    aria-hidden="true"
                    className="block font-serif text-5xl leading-none text-[#EE6C4D] select-none"
                  >
                    &ldquo;
                  </span>

                  <blockquote className="font-serif text-xl sm:text-2xl text-[#293241] leading-relaxed">
                    {story.quote}
                  </blockquote>

                  <div className="pt-6 border-t border-[#293241]/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-base font-semibold text-[#293241]">{story.clientName}</p>
                      <p className="text-xs text-[#293241]/68 mt-0.5">{story.role}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#3D5A80]">Outcome</p>
                      <p className="text-xs text-[#293241]/78 mt-0.5 leading-relaxed">
                        {story.outcome}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Story Selector Strip */}
              <div className="pt-8 mt-8 border-t border-[#293241]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {CUSTOMER_STORIES.map((item, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#293241] text-white'
                            : 'bg-[#F4F7FA] text-[#293241]/75 hover:bg-[#E0FBFC]/60 hover:text-[#293241]'
                        }`}
                      >
                        {item.clientName}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-[#293241]/55 mt-4">
          Illustrative applicant journeys shared to reflect typical Bangalore educational, personal,
          healthcare, and commercial documentation pathways.
        </p>
      </div>
    </section>
  );
}
