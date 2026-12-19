import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../animations/Reveal';
import { SafeImage } from '../components/SafeImage';
import { UttarPradeshMap } from '../components/UttarPradeshMap';
import { CompanyCultureSection } from '../components/CompanyCultureSection';
import { TrustRegistrySection } from '../components/TrustRegistrySection';
import { CtaBand } from '../components/CtaBand';

export default function AboutPage() {
  useDocumentMeta({
    title: 'About Us',
    description:
      'Learn about Kshetra Systems, our Uttar Pradesh origin, company values, capability maturity, and grounded long-term vision.',
    path: '/about',
  });

  return (
    <>
      <PageHeader
        kicker="About Us"
        title="A Technology Company With a Clear Purpose."
        description="Independent in perspective, rooted in Uttar Pradesh, and dedicated to creating useful software that serves real organizations."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* Company Overview */}
      <section className="bg-[#FFFFFF] py-20 md:py-24 border-b border-[#E9E5DE]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <Reveal className="lg:col-span-6 space-y-6">
            <p className="text-[13px] font-medium text-[#9B6140]">Company Overview</p>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.35rem)] font-medium leading-[1.18] text-[#252B3A]">
              Built to Solve Everyday Problems With Care.
            </h2>
            <p className="text-[16px] leading-[1.72] text-[#5D5C5A]">
              {siteConfig.name} was shaped around a straightforward observation: businesses,
              startups, and institutions rarely need louder technology. They need dependable
              software that organizes their work, respects their users’ time, and remains
              maintainable as requirements evolve.
            </p>
            <p className="text-[16px] leading-[1.72] text-[#5D5C5A]">
              Rather than chasing crowded templates or exaggerated claims, we focus on sound
              engineering fundamentals, plain communication, and thoughtful design—serving both
              emerging teams and established organizations looking for practical digital progress.
            </p>
            <div className="pt-4">
              <Link
                to="/approach"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#252B3A] hover:text-[#9B6140] transition-colors"
              >
                <span>See Our 8-Stage Process</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <SafeImage
              src={siteConfig.media.introWorkspace}
              alt="Minimalist daylight software studio table with laptop and architectural sketch notebook"
              aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full"
              fallbackTitle="Kshetra Systems Studio"
            />
          </Reveal>
        </div>
      </section>

      {/* Origin & Location Details */}
      <section className="bg-[#F7F4EE] py-20 md:py-24 border-b border-[#E9E5DE]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5">
            <div className="bg-[#FFFFFF] border border-[#E9E5DE] p-6 md:p-8">
              <UttarPradeshMap tone="light" />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
            <p className="text-[13px] font-medium text-[#9B6140]">Our Origin in Uttar Pradesh</p>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.35rem)] font-medium leading-[1.18] text-[#252B3A]">
              Rooted in Uttar Pradesh. Thinking Beyond Boundaries.
            </h2>
            <p className="text-[16px] leading-[1.72] text-[#5D5C5A]">
              {siteConfig.footerStatement} Our visual language draws quietly from the proportion
              and endurance of regional sandstone architecture—calm geometry and structural
              honesty without decorative nostalgia.
            </p>
            <div className="bg-[#FFFFFF] border border-[#E9E5DE] p-6 space-y-2 text-[14px] text-[#5D5C5A]">
              <p className="font-semibold text-[#252B3A]">{siteConfig.contact.regionLine}</p>
              <p>{siteConfig.contact.addressNote}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#252B3A] text-[#F7F4EE] py-20 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <Reveal className="space-y-4">
            <p className="text-[13px] font-medium text-[#D49B76]">Our Mission</p>
            <h2 className="font-serif italic text-[28px] md:text-[32px] leading-[1.32] text-[#F7F4EE]">
              “To deliver reliable, understandable software that removes operational friction and
              stays genuinely maintainable for the people who own it.”
            </h2>
            <p className="text-[14.5px] leading-relaxed text-[#D9CBB9]">
              Innovation, in our daily work, means choosing the simplest reliable mechanism that
              improves speed, clarity, or accountability—never adopting complexity for appearance.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="space-y-4 md:border-l md:border-[#F7F4EE]/15 md:pl-16">
            <p className="text-[13px] font-medium text-[#D49B76]">Our Vision</p>
            <h2 className="font-serif italic text-[28px] md:text-[32px] leading-[1.32] text-[#F7F4EE]">
              “To earn lasting trust as a disciplined technology company contributing thoughtful
              engineering and digital products from Uttar Pradesh.”
            </h2>
            <p className="text-[14.5px] leading-relaxed text-[#D9CBB9]">
              Long-term growth comes from steady delivery, clean technical stewardship, and honest
              partnerships built project by project.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Expanded 8 Values */}
      <section className="bg-[#FFFFFF] py-20 md:py-24 border-b border-[#E9E5DE]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal className="pb-12 border-b border-[#E9E5DE] space-y-3 max-w-2xl">
            <p className="text-[13px] font-medium text-[#9B6140]">Company Values</p>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.35rem)] font-medium text-[#252B3A]">
              Eight Principles That Shape Daily Work.
            </h2>
            <p className="text-[15.5px] text-[#5D5C5A]">
              How we scope projects, communicate trade-offs, review code, and support partners.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#E9E5DE]">
            {siteConfig.companyValues.map((value, idx) => (
              <Reveal
                key={value.title}
                delay={(idx % 4) * 0.04}
                className={`p-6 md:p-7 border-t border-[#E9E5DE] space-y-3 ${
                  idx % 4 !== 3 ? 'lg:border-r' : ''
                } ${idx % 2 === 0 ? 'sm:border-r lg:border-r' : 'sm:border-r-0'}`}
              >
                <span className="text-[12.5px] font-medium text-[#9B6140] tabular-nums">
                  {value.index}
                </span>
                <h3 className="text-[18px] font-medium text-[#252B3A]">{value.title}</h3>
                <p className="text-[14px] leading-[1.65] text-[#5D5C5A]">{value.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capability Maturity Matrix (distinguishing offered vs developing vs future) */}
      <section className="bg-[#F7F4EE] py-20 md:py-24 border-b border-[#E9E5DE]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 space-y-12">
          <Reveal className="space-y-3 max-w-2xl">
            <p className="text-[13px] font-medium text-[#9B6140]">Capabilities &amp; Transparency</p>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.35rem)] font-medium text-[#252B3A]">
              Clear Distinction Between Today and Tomorrow.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#5D5C5A]">
              We believe trust starts with honesty. Below we separate active capabilities from
              internal areas under refinement and future exploration.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {siteConfig.capabilityMatrix.map((block) => (
              <Reveal
                key={block.group}
                className="bg-[#FFFFFF] border border-[#E9E5DE] p-7 md:p-8 space-y-4"
              >
                <div className="space-y-1.5">
                  <h3 className="text-[19px] font-medium text-[#252B3A]">{block.group}</h3>
                  <p className="text-[13.5px] text-[#6E6B66]">{block.note}</p>
                </div>
                <ul className="space-y-2 pt-3 border-t border-[#E9E5DE] text-[14.5px] text-[#5D5C5A]">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CompanyCultureSection />
      <TrustRegistrySection />

      <CtaBand variant="indigo" />
    </>
  );
}
