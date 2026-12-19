import { siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../animations/Reveal';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { TechStackSection } from '../sections/TechStackSection';
import { CtaBand } from '../components/CtaBand';

export default function ApproachPage() {
  useDocumentMeta({
    title: 'Our Approach & Engineering Depth',
    description:
      'Explore our 8-stage development lifecycle, software architecture layers, engineering practices, and how technologies are selected per requirement.',
    path: '/approach',
  });

  return (
    <>
      <PageHeader
        kicker="Our Approach"
        title="Eight Disciplined Stages From Discussion to Care."
        description="Predictable software emerges from careful listening, clear architecture, steady engineering increments, and transparent handover—never rushed guarantees."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Our Approach' }]}
      />

      {/* 8-Stage Visual Development Lifecycle */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#E9E5DE]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 space-y-12">
          <Reveal className="space-y-3 max-w-2xl">
            <p className="text-[13px] font-medium text-[#9B6140]">Development Lifecycle</p>
            <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-medium text-[#252B3A]">
              What Clients Can Expect at Every Stage.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E9E5DE]">
            {siteConfig.lifecycleStages.map((stage, idx) => (
              <Reveal
                key={stage.index}
                delay={(idx % 4) * 0.04}
                className="p-7 border-r border-b border-[#E9E5DE] flex flex-col justify-between space-y-6 bg-[#FFFFFF] hover:bg-[#F7F4EE] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-[12.5px] tabular-nums">
                    <span className="font-semibold text-[#9B6140]">Stage {stage.index}</span>
                    <span className="h-px flex-1 bg-[#E9E5DE]" aria-hidden="true" />
                  </div>
                  <h3 className="text-[19px] font-medium text-[#252B3A]">{stage.title}</h3>
                  <p className="text-[14px] leading-[1.65] text-[#5D5C5A]">{stage.summary}</p>
                </div>
                <p className="pt-4 border-t border-[#E9E5DE] text-[12.5px] leading-relaxed text-[#6E6B66]">
                  <span className="font-semibold text-[#252B3A]">Client expectation:</span>{' '}
                  {stage.expectation}
                </p>
              </Reveal>
            ))}
          </div>

          <p className="text-[13.5px] text-[#6E6B66]">
            Timelines and commercial terms are scoped individually after requirement analysis. We do
            not publish blanket fixed delivery guarantees without understanding project complexity.
          </p>
        </div>
      </section>

      {/* Architecture Layers & Diagram */}
      <section className="bg-[#F7F4EE] py-20 md:py-24 border-b border-[#E9E5DE]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 space-y-12">
          <Reveal className="space-y-3 max-w-2xl">
            <p className="text-[13px] font-medium text-[#9B6140]">Architecture</p>
            <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-medium text-[#252B3A]">
              Structured Systems Beneath Calm Interfaces.
            </h2>
          </Reveal>

          <ArchitectureDiagram />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            {siteConfig.architectureLayers.map((item) => (
              <div
                key={item.layer}
                className="bg-[#FFFFFF] border border-[#E9E5DE] p-6 space-y-2"
              >
                <h3 className="text-[15.5px] font-semibold text-[#252B3A]">{item.layer}</h3>
                <p className="text-[13.5px] leading-[1.62] text-[#5D5C5A]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Practices */}
      <section className="bg-[#FFFFFF] py-20 md:py-24 border-b border-[#E9E5DE]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-4 space-y-4">
            <p className="text-[13px] font-medium text-[#9B6140]">Engineering Practices</p>
            <h2 className="text-[clamp(1.75rem,2.7vw,2.3rem)] font-medium text-[#252B3A]">
              Quiet Habits That Keep Software Healthy.
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#5D5C5A]">
              We do not claim fabricated security audits or certifications. Instead, we practice
              consistent engineering hygiene across every build.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
            {siteConfig.engineeringPractices.map((practice) => (
              <div key={practice.title} className="pb-5 border-b border-[#E9E5DE] space-y-1.5">
                <h3 className="text-[16px] font-medium text-[#252B3A]">{practice.title}</h3>
                <p className="text-[14px] leading-[1.6] text-[#5D5C5A]">{practice.detail}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Technology Selection Criteria */}
      <section className="bg-[#252B3A] text-[#F7F4EE] py-20 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 space-y-4">
            <p className="text-[13px] font-medium text-[#D49B76]">Technology Selection</p>
            <h2 className="text-[clamp(1.75rem,2.7vw,2.35rem)] font-medium text-[#F7F4EE]">
              Every Tool Is Chosen Around Your Context.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
            {siteConfig.selectionCriteria.map((criterion, idx) => (
              <div key={criterion} className="border-t border-[#F7F4EE]/15 pt-4 space-y-1.5">
                <span className="text-[12px] text-[#D49B76] tabular-nums">0{idx + 1}</span>
                <p className="text-[15px] leading-relaxed text-[#F7F4EE]/90">{criterion}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <TechStackSection />
      <CtaBand
        heading="Ready to plan your next step?"
        description="Start by organizing goals in our Project Brief builder or initiate a conversation directly."
        buttonLabel="Build a Project Brief"
        to="/project-brief"
      />
    </>
  );
}
