import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/contentRepository';
import { Reveal } from '../animations/Reveal';
import { SafeImage } from '../components/SafeImage';

export function WorkSection() {
  return (
    <section className="bg-[#F7F4EE] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-[#E9E5DE] items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[13px] font-medium text-[#9B6140]">Our Work</p>
              <h2 className="text-[clamp(1.85rem,3vw,2.65rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#252B3A]">
                Ideas Into Digital Experiences.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-[14.5px] leading-relaxed text-[#5D5C5A]">
                Selected internal concept studies illustrating how we think through software
                structure, interface clarity, and real operational problems.
              </p>
              <Link
                to="/work"
                className="inline-block nav-underline text-[13.5px] font-medium text-[#252B3A] hover:text-[#9B6140]"
              >
                Explore Work &amp; Classifications
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-12">
          {projects.map((project, idx) => (
            <Reveal
              key={project.slug}
              delay={idx * 0.06}
              className="group flex flex-col justify-between space-y-5"
            >
              <div className="space-y-5">
                <Link
                  to={`/projects/${project.slug}`}
                  className="block overflow-hidden bg-[#EFEAE1] border border-[#E9E5DE]"
                >
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    aspectClassName="aspect-[4/3]"
                    className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    fallbackTitle={project.name}
                  />
                </Link>

                <div className="space-y-2.5">
                  <p className="text-[12.5px] text-[#6E6B66] truncate">
                    <span className="text-[#9B6140] font-medium">{project.label}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{project.industry}</span>
                  </p>

                  <h3 className="text-[22px] font-medium text-[#252B3A] leading-snug">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="group-hover:text-[#9B6140] transition-colors"
                    >
                      {project.name}
                    </Link>
                  </h3>

                  <p className="text-[14.5px] leading-[1.65] text-[#5D5C5A]">
                    {project.shortDescription}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E9E5DE] flex items-center justify-between gap-4">
                <p className="text-[12.5px] text-[#6E6B66] truncate">
                  {project.type}
                </p>
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#252B3A] group-hover:text-[#9B6140] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View Concept</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-250 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
