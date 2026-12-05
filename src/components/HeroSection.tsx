import { useState, useEffect, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Pause, Play, CheckCircle2, ArrowRight, MessageSquare } from 'lucide-react';
import {
  HERO_SCENES,
  DESTINATION_COUNTRIES,
  buildWhatsAppUrl,
  type DocumentCategoryId,
} from '../data/consularData';
import { ResilientImage } from './ResilientImage';

export interface EnquiryPrefill {
  documentType?: DocumentCategoryId;
  destinationCountry?: string;
  requirements?: string;
  triggerCount: number;
}

interface HeroSectionProps {
  prefill: EnquiryPrefill;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  documentType: DocumentCategoryId;
  destinationCountry: string;
  requirements: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  destinationCountry?: string;
}

const DOC_TYPE_LABELS: Record<DocumentCategoryId, string> = {
  educational: 'Educational (Degree, Diploma, Mark Sheets)',
  personal: 'Personal (Birth, Marriage, Affidavit)',
  commercial: 'Commercial (Invoices, COO, POA, Company)',
  pcc: 'PCC (Police Clearance Certificate)',
};

export function HeroSection({ prefill }: HeroSectionProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    documentType: 'educational',
    destinationCountry: '',
    requirements: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [highlightForm, setHighlightForm] = useState(false);

  // Sync external prefill triggers (from Services, World Map, or Knowledge Hub)
  useEffect(() => {
    if (prefill.triggerCount === 0) return;
    setSubmittedRef(null);
    setValues((prev) => ({
      ...prev,
      documentType: prefill.documentType ?? prev.documentType,
      destinationCountry: prefill.destinationCountry ?? prev.destinationCountry,
      requirements: prefill.requirements ?? prev.requirements,
    }));
    setHighlightForm(true);
    const timer = window.setTimeout(() => setHighlightForm(false), 1400);
    return () => window.clearTimeout(timer);
  }, [prefill]);

  // Automatic cinematic reel progression
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  const activeScene = HERO_SCENES[sceneIndex];

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const phoneDigits = values.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      next.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!values.destinationCountry.trim()) {
      next.destinationCountry = 'Please select your destination country.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const code = `MC-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(code);
  };

  const whatsappSummary = buildWhatsAppUrl(
    `Hello Meridian Consular, I submitted enquiry ${submittedRef ?? ''} for ${DOC_TYPE_LABELS[values.documentType]} destined for ${values.destinationCountry || 'overseas use'}. Name: ${values.fullName}.`
  );

  return (
    <section
      id="top"
      className="relative bg-[#293241] text-white overflow-hidden"
      aria-label="Embassy Attestation and Apostille Hero"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT SPLIT: Cinematic Animated Documentary Frame + Headline */}
          <div className="lg:col-span-7 relative rounded-xl overflow-hidden min-h-[500px] sm:min-h-[560px] lg:min-h-[620px] flex flex-col justify-between border border-white/12 bg-[#1F2633]">
            {/* Multi-scene animated visual reel (compositor-only Ken Burns + crossfade) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScene.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <ResilientImage
                  src={activeScene.image}
                  alt={activeScene.alt}
                  priority
                  fallbackLabel={activeScene.label}
                  className="w-full h-full object-cover animate-ken-burns"
                />
              </motion.div>
            </AnimatePresence>

            {/* Measured contrast scrim for guaranteed WCAG AA legibility */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#293241] via-[#293241]/72 to-[#293241]/45"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#293241]/85 via-[#293241]/45 to-transparent"
              aria-hidden="true"
            />

            {/* Subtle diplomatic verification reticle & animated seal watermark graphic */}
            <svg
              className="absolute top-6 right-6 w-28 h-28 sm:w-32 sm:h-32 text-[#E0FBFC]/25 pointer-events-none hidden sm:block"
              viewBox="0 0 140 140"
              fill="none"
              aria-hidden="true"
            >
              <motion.circle
                cx="70"
                cy="70"
                r="58"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 6"
                animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '70px', originY: '70px' }}
              />
              <circle cx="70" cy="70" r="44" stroke="currentColor" strokeWidth="0.75" />
              <path
                d="M52 70L64 82L89 57"
                stroke="#EE6C4D"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.85"
              />
            </svg>

            {/* Top Scene Caption Strip */}
            <div className="relative z-10 px-6 sm:px-9 pt-7 flex items-center justify-between gap-4">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E0FBFC]">
                Embassy Attestation &amp; Apostille Services in India
              </p>
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause background reel' : 'Play background reel'}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-white px-2.5 py-1.5 rounded-md bg-[#293241]/60 border border-white/15 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause Reel' : 'Play Reel'}</span>
              </button>
            </div>

            {/* Center/Bottom Editorial Headline & Trust Statement */}
            <div className="relative z-10 px-6 sm:px-9 pb-7 pt-16 sm:pt-20 space-y-6">
              <div className="space-y-4 max-w-xl">
                <h1 className="font-serif font-semibold tracking-tight text-white leading-[1.08] text-[clamp(2.25rem,3.8vw,3.5rem)]">
                  Your Documents, Ready for the World.
                </h1>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-lg">
                  Professional assistance for educational, personal, commercial and PCC document
                  authentication. Get guidance for your international documentation requirements
                  from our Bangalore-based team.
                </p>
              </div>

              {/* Clean unboxed typographic trust indicators */}
              <div className="pt-4 border-t border-white/15">
                <p className="text-xs sm:text-sm text-[#E0FBFC]/90 leading-relaxed flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span>MEA-Related Documentation Assistance</span>
                  <span aria-hidden="true" className="text-[#98C1D9]">
                    ·
                  </span>
                  <span>ISO-Aligned Quality Processes</span>
                  <span aria-hidden="true" className="text-[#98C1D9]">
                    ·
                  </span>
                  <span>Dedicated Professional Support</span>
                  <span aria-hidden="true" className="text-[#98C1D9]">
                    ·
                  </span>
                  <span>Bangalore-Based Service Team</span>
                </p>
              </div>

              {/* Cinematic Scene Switcher */}
              <div className="pt-2">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {HERO_SCENES.map((scene, idx) => {
                    const active = idx === sceneIndex;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => setSceneIndex(idx)}
                        className={`text-left group py-2 px-2.5 rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EE6C4D] ${
                          active ? 'bg-white/12' : 'bg-white/4 hover:bg-white/8'
                        }`}
                      >
                        <div className="h-0.5 w-full bg-white/20 rounded-full overflow-hidden mb-2">
                          <div
                            className={`h-full bg-[#EE6C4D] origin-left transition-transform duration-500 ${
                              active ? 'scale-x-100' : 'scale-x-0'
                            }`}
                          />
                        </div>
                        <span
                          className={`block text-[11px] font-medium truncate ${
                            active ? 'text-white' : 'text-white/65 group-hover:text-white/90'
                          }`}
                        >
                          {scene.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SPLIT: Integrated Conversion Enquiry Form */}
          <div
            id="enquiry-form"
            className={`lg:col-span-5 bg-white text-[#293241] rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
              highlightForm
                ? 'ring-2 ring-[#EE6C4D] ring-offset-2 ring-offset-[#293241]'
                : 'border border-white/15'
            }`}
          >
            <div>
              <div className="mb-5 pb-4 border-b border-[#293241]/10">
                <p className="text-xs font-semibold text-[#3D5A80] mb-1">
                  Free Process Assessment
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#293241] tracking-tight">
                  Get Your Documents Attested
                </h2>
              </div>

              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="py-6 space-y-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#3D5A80] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-lg font-semibold text-[#293241]">
                        Enquiry Received
                      </h3>
                      <p className="text-xs font-mono tabular-nums text-[#3D5A80] mt-0.5">
                        Reference: {submittedRef}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[#293241]/80 leading-relaxed">
                    Thank you, <span className="font-semibold text-[#293241]">{values.fullName}</span>.
                    Our Bangalore documentation specialist will review your{' '}
                    <span className="font-medium">{values.documentType.toUpperCase()}</span>{' '}
                    requirement for{' '}
                    <span className="font-medium">{values.destinationCountry}</span> and contact you
                    shortly with the applicable authentication sequence and quote.
                  </p>

                  <div className="p-4 rounded-lg bg-[#E0FBFC]/45 border border-[#98C1D9]/40 text-xs text-[#293241]/85 space-y-1.5">
                    <p className="font-semibold text-[#293241]">Summary Recorded</p>
                    <p>Category: {DOC_TYPE_LABELS[values.documentType]}</p>
                    <p>Destination: {values.destinationCountry}</p>
                    <p className="font-mono tabular-nums">Contact: {values.phone}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={whatsappSummary}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#3D5A80] hover:bg-[#293241] rounded-md transition-colors whitespace-nowrap"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Continue on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setValues({
                          fullName: '',
                          phone: '',
                          email: '',
                          documentType: 'educational',
                          destinationCountry: '',
                          requirements: '',
                        });
                      }}
                      className="px-4 py-3 text-sm font-medium text-[#293241] border border-[#293241]/20 hover:bg-[#293241]/5 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                  <div>
                    <label
                      htmlFor="hero-fullname"
                      className="block text-xs font-semibold text-[#293241] mb-1"
                    >
                      Full Name <span className="text-[#EE6C4D]">*</span>
                    </label>
                    <input
                      id="hero-fullname"
                      type="text"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => {
                        setValues({ ...values, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="Enter your full name"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#293241] placeholder:text-[#293241]/40 focus:outline-none focus:ring-2 transition-all ${
                        errors.fullName
                          ? 'border-[#C0392B] focus:ring-[#C0392B]/20'
                          : 'border-[#293241]/20 focus:border-[#3D5A80] focus:ring-[#98C1D9]/40'
                      }`}
                    />
                    {errors.fullName && (
                      <p role="alert" className="text-xs text-[#C0392B] mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="hero-phone"
                        className="block text-xs font-semibold text-[#293241] mb-1"
                      >
                        Phone Number <span className="text-[#EE6C4D]">*</span>
                      </label>
                      <input
                        id="hero-phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => {
                          setValues({ ...values, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="+91 98450 00000"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#293241] placeholder:text-[#293241]/40 focus:outline-none focus:ring-2 transition-all ${
                          errors.phone
                            ? 'border-[#C0392B] focus:ring-[#C0392B]/20'
                            : 'border-[#293241]/20 focus:border-[#3D5A80] focus:ring-[#98C1D9]/40'
                        }`}
                      />
                      {errors.phone && (
                        <p role="alert" className="text-xs text-[#C0392B] mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="hero-email"
                        className="block text-xs font-semibold text-[#293241] mb-1"
                      >
                        Email Address <span className="text-[#EE6C4D]">*</span>
                      </label>
                      <input
                        id="hero-email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues({ ...values, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#293241] placeholder:text-[#293241]/40 focus:outline-none focus:ring-2 transition-all ${
                          errors.email
                            ? 'border-[#C0392B] focus:ring-[#C0392B]/20'
                            : 'border-[#293241]/20 focus:border-[#3D5A80] focus:ring-[#98C1D9]/40'
                        }`}
                      />
                      {errors.email && (
                        <p role="alert" className="text-xs text-[#C0392B] mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="hero-doctype"
                        className="block text-xs font-semibold text-[#293241] mb-1"
                      >
                        Document Type <span className="text-[#EE6C4D]">*</span>
                      </label>
                      <select
                        id="hero-doctype"
                        value={values.documentType}
                        onChange={(e) =>
                          setValues({
                            ...values,
                            documentType: e.target.value as DocumentCategoryId,
                          })
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#293241]/20 bg-white text-[#293241] focus:outline-none focus:border-[#3D5A80] focus:ring-2 focus:ring-[#98C1D9]/40 transition-all"
                      >
                        <option value="educational">Educational</option>
                        <option value="personal">Personal</option>
                        <option value="commercial">Commercial</option>
                        <option value="pcc">PCC</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="hero-country"
                        className="block text-xs font-semibold text-[#293241] mb-1"
                      >
                        Destination Country <span className="text-[#EE6C4D]">*</span>
                      </label>
                      <select
                        id="hero-country"
                        value={values.destinationCountry}
                        onChange={(e) => {
                          setValues({ ...values, destinationCountry: e.target.value });
                          if (errors.destinationCountry) {
                            setErrors({ ...errors, destinationCountry: undefined });
                          }
                        }}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#293241] focus:outline-none focus:ring-2 transition-all ${
                          errors.destinationCountry
                            ? 'border-[#C0392B] focus:ring-[#C0392B]/20'
                            : 'border-[#293241]/20 focus:border-[#3D5A80] focus:ring-[#98C1D9]/40'
                        }`}
                      >
                        <option value="">Select destination</option>
                        {DESTINATION_COUNTRIES.map((country) => (
                          <option key={country.id} value={country.name}>
                            {country.name}
                          </option>
                        ))}
                        <option value="Other Country">Other Destination Country</option>
                      </select>
                      {errors.destinationCountry && (
                        <p role="alert" className="text-xs text-[#C0392B] mt-1">
                          {errors.destinationCountry}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hero-requirements"
                      className="block text-xs font-semibold text-[#293241] mb-1"
                    >
                      Your Requirements
                    </label>
                    <textarea
                      id="hero-requirements"
                      rows={2}
                      value={values.requirements}
                      onChange={(e) => setValues({ ...values, requirements: e.target.value })}
                      placeholder="e.g., B.Tech degree from VTU Karnataka and Marriage Certificate for UAE employment"
                      className="w-full px-3.5 py-2 text-sm rounded-md border border-[#293241]/20 bg-white text-[#293241] placeholder:text-[#293241]/40 focus:outline-none focus:border-[#3D5A80] focus:ring-2 focus:ring-[#98C1D9]/40 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-white bg-[#EE6C4D] hover:bg-[#D95B3D] rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE6C4D] whitespace-nowrap"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-[#293241]/65 text-center pt-1 leading-relaxed">
                    Our team will contact you to discuss your documentation requirements.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
