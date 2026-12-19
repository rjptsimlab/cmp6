import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/contentRepository';
import type { ProjectClassification } from '../data/types';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../animations/Reveal';
import { CtaBand } from '../components/CtaBand';

const filterOptions: ('All' | ProjectClassification)[] = [
  'All',
  'Concept Project',
  'Demonstration Project',
  'Internal Product',
  'Work in Progress',
  'Completed Project',
];

export default function WorkPage() {
  const [selected, setSelected] = useState<'All' | ProjectClassification>('All');

  useDocumentMeta({
    title: 'Work & Concept Studies',
    description:
      'Transparent archive separating concept projects, demonstration studies, internal products, work in progress, and completed client projects.',
    path: '/work',
  });

  const filtered =
    selected === 'All' ? projects : projects.filter((p) => p.label === selected);

  return (
    <>
      <PageHeader
        kicker="Work & Concepts"
        title="Honest Distinction Between Ideas and Shipped Work."
        description="We never present concept studies as client engagements. Use the categories below to inspect our current concept studies and planned archive structure."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Work' }]}
      />

      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 space-y-12">
          {/* Interactive filter bar */}
          <div
            className="flex flex-wrap gap-2 pb-6 border-b border-[#E9E5DE]"
            role="group"
            aria-label="Filter projects by classification"
          >
            {filterOptions.map((option) => {
              const active = selected === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelected(option)}
                  aria-pressed={active}
                  className={`px-4 py-2 text-[13px] font-medium transition-colors rounded-[2px] whitespace-nowrap ${
                    active
                      ? 'bg-[#252B3A] text-[#F7F4EE]'
                      : 'bg-[#F7F4EE] text-[#5D5C5A] hover:text-[#252B3A]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {filtered.length === 0 ? (
            <div className="p-10 md:p-14 bg-[#F7F4EE] border border-[#E9E5DE] max-w-2xl space-y-3">
              <p className="text-[13px] font-medium text-[#9B6140]">{selected}</p>
              <h2 className="text-[22px] font-medium text-[#252B3A]">
                No entries published under this classification yet.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#5D5C5A]">
                We only publish verified client engagements and authorized case studies once
                complete and approved for public sharing.
              </p>
              <button
                type="button"
                onClick={() => setSelected('All')}
                className="pt-2 text-[13.5px] font-medium text-[#252B3A] underline underline-offset-4 hover:text-[#9B6140]"
              >
                View Concept Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filtered.map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.05} className="group flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <Link to={`/projects/${project.slug}`} className="block overflow-hidden bg-[#EFEAE1]">
                      <SafeImage
                        src={project.image}
                        alt={project.imageAlt}
                        aspectClassName="aspect-[4/3]"
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        fallbackTitle={project.name}
                      />
                    </Link>
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#6E6B66]">
                        <span className="text-[#9B6140] font-medium">{project.label}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.industry}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.type}</span>
                      </div>
                      <h2 className="text-[22px] font-medium text-[#252B3A]">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="hover:text-[#9B6140] transition-colors"
                        >
                          {project.name}
                        </Link>
                      </h2>
                      <p className="text-[14.5px] leading-[1.65] text-[#5D5C5A]">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-[#E9E5DE] flex items-center justify-between gap-4">
                    <span className="text-[12.5px] text-[#6E6B66] truncate">
                      {project.technologies.join(' · ')}
                    </span>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-[#252B3A] group-hover:text-[#9B6140] whitespace-nowrap shrink-0"
                    >
                      <span>Inspect</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          {/* Transparent Note on Testimonials & Client Logos */}
          <div className="pt-10 border-t border-[#E9E5DE] grid grid-cols-1 md:grid-cols-2 gap-8 text-[14px] text-[#5D5C5A]">
            <div className="space-y-1.5">
              <h3 className="font-semibold text-[#252B3A]">Client Testimonials</h3>
              <p>
                Genuine, approved customer testimonials will appear here when authorized for
                publication. We do not publish invented reviews or ratings.
              </p>
            </div>
            <div className="space-y-1.5">
              <h3 className="font-semibold text-[#252B3A]">Organization Logos</h3>
              <p>
                Client and partner marks are displayed only with explicit written permission.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand variant="indigo" />
    </>
  );
}
