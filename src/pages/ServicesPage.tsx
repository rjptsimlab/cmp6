import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { services } from '../data/contentRepository';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../animations/Reveal';
import { CtaBand } from '../components/CtaBand';

export default function ServicesPage() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  useDocumentMeta({
    title: 'Services',
    description:
      'Explore custom software development, web and mobile engineering, AI & automation, UI/UX design, and cloud infrastructure services from Kshetra Systems.',
    path: '/services',
  });

  return (
    <>
      <PageHeader
        kicker="Services"
        title="Focused Capabilities Built Around Real Work."
        description="Expand any service below for a concise preview of deliverables, lifecycle, and fit—or open the full service page for complete detail."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      <section className="bg-[#FFFFFF] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 divide-y divide-[#E9E5DE]">
          {services.map((service) => {
            const isExpanded = expandedSlug === service.slug;
            return (
              <Reveal key={service.slug} className="py-10 md:py-12 first:pt-4">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5 space-y-3">
                    <span className="text-[13px] font-medium text-[#9B6140] tabular-nums">
                      {service.index}
                    </span>
                    <h2 className="text-[25px] md:text-[28px] font-medium leading-tight text-[#252B3A]">
                      <Link
                        to={`/services/${service.slug}`}
                        className="hover:text-[#9B6140] transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h2>
                    <p className="text-[15px] leading-[1.68] text-[#5D5C5A]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-4 space-y-2.5">
                    <h3 className="text-[13px] font-semibold text-[#252B3A]">Core Scope</h3>
                    <ul className="space-y-1.5 text-[14.5px] text-[#5D5C5A]">
                      {service.capabilities.map((cap) => (
                        <li key={cap}>{cap}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-3 flex flex-wrap lg:flex-col lg:items-end gap-3 pt-1">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium text-[#F7F4EE] bg-[#252B3A] hover:bg-[#31384B] transition-colors rounded-[2px] whitespace-nowrap shrink-0"
                    >
                      <span>Full Details</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setExpandedSlug(isExpanded ? null : service.slug)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5D5C5A] hover:text-[#252B3A] transition-colors py-1"
                    >
                      <span>{isExpanded ? 'Hide Summary' : 'Quick Preview'}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-8 pt-8 border-t border-[#E9E5DE] grid grid-cols-1 md:grid-cols-3 gap-8 bg-[#F7F4EE] p-6 md:p-8">
                    <div className="space-y-2.5">
                      <h4 className="text-[13px] font-semibold text-[#252B3A]">Who Needs This</h4>
                      <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[#5D5C5A]">
                        {service.whoNeedsThis.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2.5">
                      <h4 className="text-[13px] font-semibold text-[#252B3A]">Typical Lifecycle</h4>
                      <ol className="space-y-1.5 text-[13.5px] leading-relaxed text-[#5D5C5A] list-decimal list-inside">
                        {service.projectLifecycle.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-[13px] font-semibold text-[#252B3A]">
                        Client Involvement &amp; Care
                      </h4>
                      <p className="text-[13.5px] leading-relaxed text-[#5D5C5A]">
                        {service.clientInvolvement}
                      </p>
                      <p className="text-[13px] text-[#6E6B66]">
                        {service.techOptions.join(' · ')}
                      </p>
                    </div>
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBand
        heading="Need help scoping your project?"
        description="Use our structured Project Brief generator to organize goals, features, and platforms—or send a message directly."
        buttonLabel="Start a Project Brief"
        to="/project-brief"
      />
    </>
  );
}
