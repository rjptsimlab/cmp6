import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { faqs } from '../data/contentRepository';
import { trackEvent } from '../utils/analytics';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { CtaBand } from '../components/CtaBand';

const faqCategories = ['All', 'General', 'Development', 'Commercial', 'Technical'] as const;

export default function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof faqCategories)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openQuestion, setOpenQuestion] = useState<string | null>(faqs[0]?.question ?? null);

  useDocumentMeta({
    title: 'Frequently Asked Questions',
    description:
      'Straightforward answers about Kshetra Systems, software development workflows, estimates, ownership, and technical support.',
    path: '/faq',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((entry) => ({
        '@type': 'Question',
        name: entry.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: entry.answer,
        },
      })),
    },
  });

  const normalized = searchQuery.trim().toLowerCase();
  const filtered = faqs.filter((item) => {
    const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchSearch =
      !normalized ||
      item.question.toLowerCase().includes(normalized) ||
      item.answer.toLowerCase().includes(normalized);
    return matchCat && matchSearch;
  });

  return (
    <>
      <PageHeader
        kicker="FAQ"
        title="Straightforward Answers."
        description="Filter by topic or search across general, development, commercial, and technical questions."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]}
      />

      <section className="bg-[#FFFFFF] py-14 md:py-24">
        <div className="max-w-[920px] mx-auto px-6 md:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E9E5DE]">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter FAQs by category">
              {faqCategories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 text-[13px] font-medium rounded-[2px] transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#252B3A] text-[#F7F4EE]'
                        : 'bg-[#F7F4EE] text-[#5D5C5A] hover:text-[#252B3A]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-[#6E6B66] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions"
                aria-label="Search frequently asked questions"
                className="w-full bg-[#F7F4EE] border border-[#E9E5DE] pl-10 pr-4 py-2 text-[14px] text-[#202124] placeholder:text-[#6E6B66] focus:outline-none focus:border-[#252B3A] rounded-[2px]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="p-8 bg-[#F7F4EE] border border-[#E9E5DE] space-y-3 text-[15px] text-[#5D5C5A]">
              <p>No matching questions found.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="text-[13.5px] font-medium text-[#252B3A] underline underline-offset-4"
              >
                Reset search
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E9E5DE] border-b border-[#E9E5DE]">
              {filtered.map((faq, idx) => {
                const isOpen = openQuestion === faq.question;
                const buttonId = `faq-trigger-${idx}`;
                const panelId = `faq-panel-${idx}`;
                return (
                  <div key={faq.question}>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => {
                        trackEvent('faq_toggle', { category: faq.category });
                        setOpenQuestion(isOpen ? null : faq.question);
                      }}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full py-6 text-left flex items-start justify-between gap-6 group"
                    >
                      <div className="space-y-1">
                        <span className="block text-[12px] text-[#9B6140] font-medium">
                          {faq.category}
                        </span>
                        <span className="block text-[18px] font-medium text-[#252B3A] group-hover:text-[#9B6140] transition-colors">
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#5D5C5A] shrink-0 mt-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#252B3A]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pb-6 pr-8 text-[15.5px] leading-[1.7] text-[#5D5C5A]"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <CtaBand
        heading="Have a question not covered here?"
        description="Send us a note directly and we will respond clearly."
      />
    </>
  );
}
