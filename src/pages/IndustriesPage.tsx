import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { industries } from '../data/contentRepository';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../animations/Reveal';
import { CtaBand } from '../components/CtaBand';

export default function IndustriesPage() {
  useDocumentMeta({
    title: 'Industries',
    description:
      'Explore practical software directions across education, healthcare, pharmaceutical, manufacturing, retail, e-commerce, professional services, enterprise, media, and logistics.',
    path: '/industries',
  });

  return (
    <>
      <PageHeader
        kicker="Industries"
        title="Practical Directions Across Ten Sectors."
        description="Good software adapts to the pace, records, and constraints of each domain. Listed items indicate potential solutions rather than claimed past deployments."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}
      />

      <section className="bg-[#F7F4EE] border-b border-[#E9E5DE] py-6">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-[#5D5C5A]">
          {industries.map((sector) => (
            <a
              key={sector.id}
              href={`#${sector.id}`}
              className="hover:text-[#9B6140] transition-colors whitespace-nowrap"
            >
              {sector.name}
            </a>
          ))}
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 divide-y divide-[#E9E5DE]">
          {industries.map((sector) => (
            <Reveal key={sector.id} className="py-12 md:py-16 first:pt-4 scroll-mt-24">
              <div id={sector.id} className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-4 space-y-3">
                    <span className="text-[13px] font-medium text-[#9B6140] tabular-nums">
                      {sector.index}
                    </span>
                    <h2 className="text-[26px] md:text-[30px] font-medium text-[#252B3A]">
                      {sector.name}
                    </h2>
                    <p className="text-[15px] leading-[1.68] text-[#5D5C5A]">
                      {sector.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-4 space-y-3">
                    <h3 className="text-[13px] font-semibold text-[#252B3A]">
                      Common Challenges
                    </h3>
                    <ul className="space-y-2 text-[14.5px] leading-[1.6] text-[#5D5C5A]">
                      {sector.challenges.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-4 space-y-3">
                    <h3 className="text-[13px] font-semibold text-[#252B3A]">
                      Possible Software Solutions
                    </h3>
                    <ul className="space-y-2 text-[14.5px] leading-[1.6] text-[#5D5C5A]">
                      {sector.possibleSolutions.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-[#F7F4EE] border border-[#E9E5DE] p-6 md:p-7 grid grid-cols-1 md:grid-cols-3 gap-6 text-[13.5px]">
                  <div className="space-y-1.5">
                    <p className="font-semibold text-[#252B3A]">Useful Features</p>
                    <p className="text-[#5D5C5A]">{sector.usefulFeatures.join(' · ')}</p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-semibold text-[#252B3A]">Potential Workflow</p>
                    <p className="text-[#5D5C5A]">{sector.potentialWorkflows.join(' ')}</p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-semibold text-[#252B3A]">Relevant Tech &amp; Services</p>
                    <p className="text-[#5D5C5A]">{sector.relevantTechnology.join(' · ')}</p>
                    <div className="pt-1 flex flex-wrap gap-x-4 gap-y-1">
                      {sector.relatedServices.map((rel) => (
                        <Link
                          key={rel.slug}
                          to={`/services/${rel.slug}`}
                          className="inline-flex items-center gap-1 text-[#9B6140] font-medium hover:text-[#252B3A]"
                        >
                          <span>{rel.label}</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        heading="Working in a sector with unique operational needs?"
        description="Tell us about your daily workflows and constraints. We will listen carefully before proposing a path forward."
      />
    </>
  );
}
