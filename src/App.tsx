import { useState, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection, type EnquiryPrefill } from './components/HeroSection';
import { DocumentServicesSection } from './components/DocumentServicesSection';
import { ProcessJourneySection } from './components/ProcessJourneySection';
import { WorldMapSection } from './components/WorldMapSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { KnowledgeHubSection } from './components/KnowledgeHubSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { FinalConversionAndFooter } from './components/FinalConversionAndFooter';
import { CallbackModal } from './components/CallbackModal';
import type { DocumentCategoryId } from './data/consularData';

export default function App() {
  const [activeServiceCategory, setActiveServiceCategory] =
    useState<DocumentCategoryId>('educational');
  const [callbackModalOpen, setCallbackModalOpen] = useState(false);
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill>({
    triggerCount: 0,
  });

  const scrollToEnquiry = useCallback(
    (opts?: {
      documentType?: DocumentCategoryId;
      destinationCountry?: string;
      requirements?: string;
    }) => {
      if (opts) {
        setEnquiryPrefill((prev) => ({
          documentType: opts.documentType ?? prev.documentType,
          destinationCountry: opts.destinationCountry ?? prev.destinationCountry,
          requirements: opts.requirements ?? prev.requirements,
          triggerCount: prev.triggerCount + 1,
        }));
      }
      const el = document.getElementById('enquiry-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },
    []
  );

  const navigateToService = useCallback((category: DocumentCategoryId) => {
    setActiveServiceCategory(category);
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#293241]">
        <Navbar onRequestQuote={() => scrollToEnquiry()} />

        <main className="flex-1">
          <HeroSection prefill={enquiryPrefill} />

          <DocumentServicesSection
            activeCategory={activeServiceCategory}
            onSelectCategory={setActiveServiceCategory}
            onStartEnquiry={(category, note) =>
              scrollToEnquiry({ documentType: category, requirements: note })
            }
          />

          <ProcessJourneySection onStartEnquiry={() => scrollToEnquiry()} />

          <WorldMapSection
            onEnquireCountry={(countryName) =>
              scrollToEnquiry({
                destinationCountry: countryName,
                requirements: `Attestation / Apostille guidance for ${countryName}`,
              })
            }
          />

          <WhyChooseUsSection />

          <KnowledgeHubSection
            onNavigateToService={navigateToService}
            onEnquireTopic={(category, topicTitle) =>
              scrollToEnquiry({ documentType: category, requirements: topicTitle })
            }
          />

          <TestimonialsSection />

          <FaqSection onOpenCallback={() => setCallbackModalOpen(true)} />

          <FinalConversionAndFooter
            onRequestQuote={() => scrollToEnquiry()}
            onOpenCallback={() => setCallbackModalOpen(true)}
            onSelectService={navigateToService}
          />
        </main>

        <CallbackModal
          open={callbackModalOpen}
          onClose={() => setCallbackModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
