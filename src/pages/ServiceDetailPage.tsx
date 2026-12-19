import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getServiceBySlug, services } from '../data/contentRepository';
import { siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../animations/Reveal';
import { CtaBand } from '../components/CtaBand';
import NotFoundPage from './NotFoundPage';

export default function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const service = getServiceBySlug(slug);

  useDocumentMeta({
    title: service ? service.title : 'Service Not Found',
    description: service
      ? service.summary
      : 'Explore our software development and technology services.',
    path: `/services/${slug}`,
    jsonLd: service
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.summary,
          provider: {
            '@type': 'Organization',
            name: siteConfig.name,
          },
          areaServed: 'India',
        }
      : undefined,
  });

  if (!service) {
    return <NotFoundPage />;
  }

  const related = services.filter((s) => service.relatedSlugs.includes(s.slug));

  return (
    <>
      <PageHeader
        kicker={`Service ${service.index}`}
        title={service.title}
        description={service.summary}
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.shortTitle },
        ]}
      />

      <section className="bg-[#FFFFFF] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-8 space-y-14">
            <Reveal className="space-y-4">
              <h2 className="text-[24px] font-medium text-[#252B3A]">What This Service Means</h2>
              <p className="text-[16px] leading-[1.75] text-[#5D5C5A]">{service.meaning}</p>
              <p className="font-serif italic text-[22px] text-[#252B3A] pt-2">
                {service.tagline}
              </p>
            </Reveal>

            <Reveal className="pt-10 border-t border-[#E9E5DE] grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <h2 className="text-[21px] font-medium text-[#252B3A]">Business Problems Solved</h2>
                <ul className="space-y-2.5 text-[14.5px] leading-[1.65] text-[#5D5C5A]">
                  {service.problemsAddressed.map((item) => (
                    <li key={item} className="pb-2.5 border-b border-[#E9E5DE]/70 last:border-b-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <h2 className="text-[21px] font-medium text-[#252B3A]">Who Needs This Service</h2>
                <ul className="space-y-2.5 text-[14.5px] leading-[1.65] text-[#5D5C5A]">
                  {service.whoNeedsThis.map((item) => (
                    <li key={item} className="pb-2.5 border-b border-[#E9E5DE]/70 last:border-b-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal className="pt-10 border-t border-[#E9E5DE] grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <h2 className="text-[21px] font-medium text-[#252B3A]">Features &amp; Deliverables</h2>
                <ul className="space-y-2.5 text-[15px] leading-[1.6] text-[#5D5C5A]">
                  {service.whatWeBuild.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <h2 className="text-[21px] font-medium text-[#252B3A]">Typical Applications</h2>
                <ul className="space-y-2.5 text-[15px] leading-[1.6] text-[#5D5C5A]">
                  {service.applications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal className="pt-10 border-t border-[#E9E5DE] space-y-6">
              <h2 className="text-[24px] font-medium text-[#252B3A]">Development Methodology</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {service.approachSteps.map((step, i) => (
                  <div key={step.phase} className="bg-[#F7F4EE] border border-[#E9E5DE] p-6 space-y-2">
                    <span className="text-[12.5px] font-medium text-[#9B6140] tabular-nums">
                      0{i + 1}
                    </span>
                    <h3 className="text-[17px] font-medium text-[#252B3A]">{step.phase}</h3>
                    <p className="text-[14px] leading-[1.6] text-[#5D5C5A]">{step.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="pt-10 border-t border-[#E9E5DE] grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <h2 className="text-[20px] font-medium text-[#252B3A]">Project Lifecycle</h2>
                <ol className="space-y-2 text-[14.5px] leading-[1.65] text-[#5D5C5A] list-decimal list-inside">
                  {service.projectLifecycle.map((stage) => (
                    <li key={stage}>{stage}</li>
                  ))}
                </ol>
              </div>
              <div className="space-y-5">
                <div className="space-y-2">
                  <h2 className="text-[20px] font-medium text-[#252B3A]">
                    Expected Client Involvement
                  </h2>
                  <p className="text-[14.5px] leading-[1.65] text-[#5D5C5A]">
                    {service.clientInvolvement}
                  </p>
                </div>
                <div className="space-y-2 pt-3 border-t border-[#E9E5DE]">
                  <h3 className="text-[16px] font-medium text-[#252B3A]">
                    Maintenance &amp; Support
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#5D5C5A]">
                    {service.maintenanceSupport}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal className="pt-10 border-t border-[#E9E5DE] space-y-5">
              <h2 className="text-[24px] font-medium text-[#252B3A]">Frequently Asked Questions</h2>
              <div className="divide-y divide-[#E9E5DE]">
                {service.faqs.map((faq) => (
                  <div key={faq.question} className="py-5 space-y-2">
                    <h3 className="text-[16.5px] font-medium text-[#252B3A]">{faq.question}</h3>
                    <p className="text-[15px] leading-[1.68] text-[#5D5C5A]">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            {related.length > 0 && (
              <Reveal className="pt-10 border-t border-[#E9E5DE] space-y-5">
                <h2 className="text-[20px] font-medium text-[#252B3A]">Related Services</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/services/${item.slug}`}
                      className="p-5 bg-[#F7F4EE] border border-[#E9E5DE] hover:bg-[#FFFFFF] transition-colors space-y-2"
                    >
                      <span className="text-[12px] text-[#9B6140] tabular-nums">{item.index}</span>
                      <p className="text-[15.5px] font-medium text-[#252B3A]">{item.shortTitle}</p>
                    </Link>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-[#F7F4EE] border border-[#E9E5DE] p-7 space-y-5">
              <h3 className="text-[14px] font-semibold text-[#252B3A]">Technology Options</h3>
              <p className="text-[14.5px] leading-[1.7] text-[#5D5C5A]">
                {service.techOptions.join(' · ')}
              </p>
              <div className="pt-4 border-t border-[#E9E5DE] space-y-3">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[13.5px] font-medium text-[#F7F4EE] bg-[#252B3A] hover:bg-[#31384B] transition-colors rounded-[2px]"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/project-brief"
                  className="w-full inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium text-[#252B3A] border border-[#252B3A] hover:bg-[#FFFFFF] transition-colors rounded-[2px]"
                >
                  Build a Project Brief
                </Link>
              </div>
            </div>

            <div className="border-t border-[#E9E5DE] pt-6 space-y-3">
              <h3 className="text-[13px] font-semibold text-[#252B3A]">All Services</h3>
              <nav className="flex flex-col divide-y divide-[#E9E5DE]" aria-label="Services list">
                {services.map((item) => {
                  const active = item.slug === service.slug;
                  return (
                    <Link
                      key={item.slug}
                      to={`/services/${item.slug}`}
                      className={`py-3 text-[14px] flex items-center justify-between transition-colors ${
                        active
                          ? 'text-[#9B6140] font-medium'
                          : 'text-[#5D5C5A] hover:text-[#252B3A]'
                      }`}
                    >
                      <span>{item.shortTitle}</span>
                      <span className="tabular-nums text-[12px] text-[#6E6B66]">
                        {item.index}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#252B3A] hover:text-[#9B6140]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Services</span>
            </Link>
          </aside>
        </div>
      </section>

      <CtaBand variant="indigo" />
    </>
  );
}
