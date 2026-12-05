import { motion } from 'motion/react';
import { ASSETS, WHY_CHOOSE_PILLARS } from '../data/consularData';
import { ResilientImage } from './ResilientImage';

export function WhyChooseUsSection() {
  return (
    <section
      className="py-20 lg:py-28 bg-[#E0FBFC]/30 border-b border-[#293241]/8"
      aria-labelledby="why-choose-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Asymmetric Editorial Photography Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#3D5A80]">
                Why Applicants Work With Our Desk
              </p>
              <h2
                id="why-choose-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#293241] leading-[1.12] tracking-tight"
              >
                Documentation Support That Moves You Forward
              </h2>
              <p className="text-base text-[#293241]/75 leading-relaxed pt-1">
                Cross-border filings leave little room for procedural guesswork. Our Bangalore
                consultancy combines careful document review with structured communication from
                initial enquiry to verified return.
              </p>
            </div>

            <div className="relative rounded-xl overflow-hidden flex-1 min-h-[360px] lg:min-h-[440px] border border-[#293241]/10 bg-white">
              <ResilientImage
                src={ASSETS.heroConsultant}
                alt="Bangalore documentation specialist reviewing client certificate folders"
                fallbackLabel="Bangalore Advisory Desk"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#293241]/92 via-[#293241]/55 to-transparent text-white">
                <p className="text-xs font-mono tabular-nums text-[#E0FBFC] mb-1">
                  Residency Road · Bengaluru
                </p>
                <p className="text-sm text-white/90 leading-relaxed">
                  Dedicated assistance for Karnataka, pan-India, and overseas NRI applicants.
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Numbered Pillar Sequence (No repetitive card grids) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="bg-white rounded-xl border border-[#293241]/10 divide-y divide-[#293241]/10 px-6 sm:px-9 py-2">
              {WHY_CHOOSE_PILLARS.map((pillar, index) => (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-baseline"
                >
                  <div className="sm:col-span-2">
                    <span className="font-mono tabular-nums text-sm font-semibold text-[#EE6C4D]">
                      {pillar.number}.
                    </span>
                  </div>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h3 className="text-lg font-semibold text-[#293241] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#293241]/74 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
