import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ArrowRight, X, BookOpen } from 'lucide-react';
import {
  ASSETS,
  KNOWLEDGE_ARTICLES,
  type DocumentCategoryId,
  type KnowledgeArticle,
} from '../data/consularData';
import { ResilientImage } from './ResilientImage';

interface KnowledgeHubSectionProps {
  onNavigateToService: (category: DocumentCategoryId) => void;
  onEnquireTopic: (category: DocumentCategoryId, topicTitle: string) => void;
}

export function KnowledgeHubSection({
  onNavigateToService,
  onEnquireTopic,
}: KnowledgeHubSectionProps) {
  const [activeArticle, setActiveArticle] = useState<KnowledgeArticle | null>(null);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle]);

  const [featuredArticle, ...secondaryArticles] = KNOWLEDGE_ARTICLES;

  return (
    <section
      id="guides"
      className="py-20 lg:py-28 bg-white border-b border-[#293241]/8"
      aria-labelledby="guides-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#3D5A80] mb-3">
              Interactive Document Knowledge Hub
            </p>
            <h2
              id="guides-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#293241] leading-[1.12] tracking-tight"
            >
              Essential Guides to Attestation &amp; Apostille in India
            </h2>
          </div>
          <p className="text-sm text-[#293241]/70 max-w-sm leading-relaxed">
            Plain-language procedural briefings covering MEA Apostille, State HRD, civil records,
            commercial legalization, and PCC timing.
          </p>
        </div>

        {/* Editorial Magazine Grid: 1 Featured Photographic Lead + 5 Clean Index Entries */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Featured Lead Article */}
          <article className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#293241]/12 overflow-hidden bg-[#F7FAFC]">
            <div className="aspect-[4/3] overflow-hidden bg-[#293241]">
              <ResilientImage
                src={ASSETS.heroVerification}
                alt="Embossed certificate and passport documentation reference guide"
                fallbackLabel="Consular Guide"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-[#3D5A80] font-medium">
                  <span>{featuredArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>Featured Briefing</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-[#293241] leading-snug">
                  {featuredArticle.title}
                </h3>

                <p className="text-sm sm:text-base text-[#293241]/75 leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#293241]/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveArticle(featuredArticle)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EE6C4D] hover:text-[#D95B3D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Read Full Briefing</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateToService(featuredArticle.relatedService)}
                  className="text-xs font-medium text-[#3D5A80] hover:text-[#293241] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  {featuredArticle.relatedServiceLabel}
                </button>
              </div>
            </div>
          </article>

          {/* Editorial Index of 5 Topics */}
          <div className="lg:col-span-7 divide-y divide-[#293241]/10 border-t border-b border-[#293241]/10 flex flex-col justify-between">
            {secondaryArticles.map((article, idx) => (
              <article
                key={article.id}
                className="py-5 sm:py-6 group flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex items-center gap-2 text-xs text-[#3D5A80] font-medium">
                    <span className="font-mono tabular-nums text-[#293241]/55">
                      0{idx + 2}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-[#293241] group-hover:text-[#3D5A80] transition-colors">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EE6C4D]"
                    >
                      {article.title}
                    </button>
                  </h3>

                  <p className="text-sm text-[#293241]/72 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="flex sm:flex-col items-start sm:items-end gap-3 sm:gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#293241] border border-[#293241]/18 hover:border-[#3D5A80] hover:bg-[#F4F7FA] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#3D5A80]" />
                    <span>Read Guide</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateToService(article.relatedService)}
                    className="text-xs font-medium text-[#3D5A80] hover:text-[#EE6C4D] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    View Service
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial Reading Drawer Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-drawer-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="fixed inset-0 bg-[#293241]/70 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-xl h-full bg-white shadow-2xl overflow-y-auto flex flex-col justify-between"
            >
              <div className="p-6 sm:p-9 space-y-6">
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#293241]/10">
                  <div>
                    <p className="text-xs font-medium text-[#3D5A80] mb-1.5">
                      {activeArticle.category} · {activeArticle.readTime}
                    </p>
                    <h3
                      id="article-drawer-title"
                      className="font-serif text-2xl sm:text-3xl font-semibold text-[#293241] leading-snug"
                    >
                      {activeArticle.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(null)}
                    aria-label="Close guide"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#293241]/60 hover:text-[#293241] hover:bg-[#293241]/5 shrink-0 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-base text-[#293241]/85 leading-relaxed font-medium">
                  {activeArticle.excerpt}
                </p>

                <div className="space-y-6">
                  {activeArticle.sections.map((sec) => (
                    <div key={sec.heading} className="space-y-2">
                      <h4 className="text-base font-semibold text-[#293241]">{sec.heading}</h4>
                      <p className="text-sm sm:text-base text-[#293241]/78 leading-relaxed">
                        {sec.body}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="p-5 rounded-lg bg-[#E0FBFC]/50 border border-[#98C1D9]/45">
                  <p className="text-xs font-semibold text-[#3D5A80] mb-1">Key Takeaway</p>
                  <p className="text-sm text-[#293241] leading-relaxed">
                    {activeArticle.keyTakeaway}
                  </p>
                </div>
              </div>

              <div className="sticky bottom-0 bg-white border-t border-[#293241]/10 p-6 sm:px-9 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const rel = activeArticle.relatedService;
                    setActiveArticle(null);
                    onNavigateToService(rel);
                  }}
                  className="text-sm font-semibold text-[#3D5A80] hover:text-[#293241] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  Go to {activeArticle.relatedServiceLabel}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const rel = activeArticle.relatedService;
                    const title = activeArticle.title;
                    setActiveArticle(null);
                    onEnquireTopic(rel, `Question regarding: ${title}`);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#EE6C4D] hover:bg-[#D95B3D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Ask a Specialist</span>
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
