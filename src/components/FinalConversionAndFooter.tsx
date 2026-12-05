import { ArrowRight, PhoneCall, MessageSquare, MapPin, Mail, Clock } from 'lucide-react';
import {
  ASSETS,
  CONTACT_INFO,
  buildWhatsAppUrl,
  type DocumentCategoryId,
} from '../data/consularData';
import { ResilientImage } from './ResilientImage';

interface FinalConversionAndFooterProps {
  onRequestQuote: () => void;
  onOpenCallback: () => void;
  onSelectService: (category: DocumentCategoryId) => void;
}

export function FinalConversionAndFooter({
  onRequestQuote,
  onOpenCallback,
  onSelectService,
}: FinalConversionAndFooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Meridian Consular, I need guidance on Embassy Attestation / Apostille services in India.'
  );

  return (
    <>
      {/* SECTION 09 — Final Conversion Band */}
      <section
        className="bg-[#293241] text-white py-20 lg:py-24 border-b border-white/10"
        aria-labelledby="final-cta-heading"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-medium text-[#98C1D9]">
                Start Your Documentation Assessment
              </p>
              <h2
                id="final-cta-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold text-white leading-[1.1] tracking-tight"
              >
                Your International Journey Starts With the Right Documentation.
              </h2>
              <p className="text-base text-white/80 leading-relaxed max-w-xl">
                Tell us your document type and destination country. Our team can guide you through
                the applicable attestation and apostille requirements.
              </p>

              {/* Conversion Action Hierarchy */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#EE6C4D] hover:bg-[#D95B3D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Request a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenCallback}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/25 hover:bg-white/10 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <PhoneCall className="w-4 h-4 text-[#98C1D9]" />
                  <span>Talk to Our Expert</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#E0FBFC] border border-[#98C1D9]/35 hover:bg-[#3D5A80]/60 rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#98C1D9]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Editorial Document-Themed Visual */}
            <div className="lg:col-span-5">
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-white/12">
                <ResilientImage
                  src={ASSETS.personalPassport}
                  alt="Archival document folders, official envelopes, and passport prepared for international use"
                  fallbackLabel="International Documentation"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#293241]/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-xs text-[#E0FBFC]">
                  Bengaluru Advisory Desk · Educational · Personal · Commercial · PCC
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Footer */}
      <footer className="bg-[#202733] text-white/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand & Office Summary */}
            <div className="lg:col-span-5 space-y-4">
              <a
                href="#top"
                className="font-serif text-2xl font-semibold text-white tracking-tight inline-block"
              >
                {CONTACT_INFO.brandName}
              </a>
              <p className="text-sm text-white/70 leading-relaxed max-w-md">
                International documentation consultancy in Bengaluru assisting students, healthcare
                professionals, working specialists, families, and exporters with Embassy Attestation
                and MEA Apostille procedures across India.
              </p>
              <div className="pt-2 space-y-2 text-sm text-white/75">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#98C1D9] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#98C1D9] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.hours}</span>
                </p>
              </div>
            </div>

            {/* Services Quick Links */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold text-[#98C1D9]">Document Services</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectService('educational')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Educational Certificate Attestation
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectService('personal')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Personal Certificate Attestation
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectService('commercial')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Commercial Document Attestation
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectService('pcc')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    PCC Attestation &amp; Verification
                  </button>
                </li>
              </ul>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold text-[#98C1D9]">Explore</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#process" className="hover:text-white transition-colors">
                    Document Journey
                  </a>
                </li>
                <li>
                  <a href="#destinations" className="hover:text-white transition-colors">
                    Destination Map
                  </a>
                </li>
                <li>
                  <a href="#guides" className="hover:text-white transition-colors">
                    Knowledge Hub
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    Common Questions
                  </a>
                </li>
              </ul>
            </div>

            {/* Direct Contact */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold text-[#98C1D9]">Direct Desk</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 font-mono tabular-nums text-white hover:text-[#E0FBFC] transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#EE6C4D]" aria-hidden="true" />
                    <span>{CONTACT_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#98C1D9]" aria-hidden="true" />
                    <span>{CONTACT_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#E0FBFC] hover:text-white transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#EE6C4D]" aria-hidden="true" />
                    <span>WhatsApp Consultation</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
            <p>
              &copy; {new Date().getFullYear()} {CONTACT_INFO.brandName}, Bengaluru. All rights
              reserved.
            </p>
            <p className="max-w-xl sm:text-right leading-relaxed">
              Independent documentation facilitation desk. Final authentication, apostille, and
              legalization decisions rest solely with the respective Indian state departments,
              Ministry of External Affairs, and foreign embassies.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
