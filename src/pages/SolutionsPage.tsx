import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { solutions } from '../data/contentRepository';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../animations/Reveal';
import { CtaBand } from '../components/CtaBand';

export default function SolutionsPage() {
  useDocumentMeta({
    title: 'Solutions',
    description:
      'Discover how Kshetra Systems approaches business management software, education and healthcare tools, workflow automation, and digital transformation.',
    path: '/solutions',
  });

  return (
    <>
      <PageHeader
        kicker="Solutions"
        title="Practical Software Directions for Everyday Operations."
        description="Rather than claiming rigid prebuilt products, we tailor focused software architectures around your specific operational priorities."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Solutions' }]}
      />

      <section className="bg-[#FFFFFF] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 divide-y divide-[#E9E5DE]">
          {solutions.map((solution) => (
            <Reveal key={solution.id} className="py-12 md:py-14 first:pt-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-3">
                  <span className="text-[13px] font-medium text-[#9B6140] tabular-nums">
                    {solution.index}
                  </span>
                  <h2 className="text-[24px] md:text-[28px] font-medium text-[#252B3A]">
                    {solution.title}
                  </h2>
                  <p className="text-[15.5px] leading-[1.68] text-[#5D5C5A]">
                    {solution.summary}
                  </p>
                  <p className="pt-2 text-[13px] text-[#6E6B66]">
                    Well suited for: <span className="text-[#252B3A]">{solution.idealFor}</span>
                  </p>
                </div>

                <div className="lg:col-span-3 space-y-2.5">
                  <h3 className="text-[13px] font-semibold text-[#252B3A]">Common Friction</h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#5D5C5A]">
                    {solution.challenges}
                  </p>
                </div>

                <div className="lg:col-span-4 space-y-3">
                  <h3 className="text-[13px] font-semibold text-[#252B3A]">Practical Use Cases</h3>
                  <ul className="space-y-2 text-[14.5px] text-[#5D5C5A]">
                    {solution.useCases.map((uc) => (
                      <li key={uc}>{uc}</li>
                    ))}
                  </ul>
                  <div className="pt-3 flex flex-wrap gap-x-6 gap-y-2">
                    <Link
                      to={`/services/${solution.relatedServiceSlug}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#252B3A] hover:text-[#9B6140] transition-colors"
                    >
                      <span>Related Service</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/project-brief"
                      className="text-[13.5px] font-medium text-[#9B6140] hover:text-[#252B3A] transition-colors"
                    >
                      Outline a Brief
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand variant="indigo" />
    </>
  );
}
