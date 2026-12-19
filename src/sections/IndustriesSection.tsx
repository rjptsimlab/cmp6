import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { industries } from '../data/contentRepository';
import { Reveal } from '../animations/Reveal';

export function IndustriesSection() {
  return (
    <section className="bg-[#FFFFFF] border-y border-[#E9E5DE] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#E9E5DE] items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[13px] font-medium text-[#9B6140]">Industries We Can Support</p>
              <h2 className="text-[clamp(1.85rem,3vw,2.65rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#252B3A]">
                Technology Across Different Sectors.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-4 lg:text-right">
              <p className="text-[15px] leading-relaxed text-[#5D5C5A] lg:ml-auto lg:max-w-sm">
                Different industries carry distinct workflows and constraints. Here are the
                sectors our engineering approach is structured to serve.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-b border-[#E9E5DE]">
          {industries.map((sector, idx) => (
            <Reveal
              key={sector.id}
              delay={(idx % 5) * 0.04}
              className={`accent-sweep group border-t border-[#E9E5DE] p-6 flex flex-col justify-between min-h-[172px] transition-colors duration-200 hover:bg-[#F7F4EE] ${
                idx % 5 !== 4 ? 'lg:border-r' : 'lg:border-r-0'
              } ${idx % 2 === 0 ? 'sm:border-r' : 'sm:border-r-0'}`}
            >
              <div className="space-y-3">
                <span className="text-[12.5px] font-medium text-[#9B6140] tabular-nums">
                  {sector.index}
                </span>
                <h3 className="text-[18px] font-medium text-[#252B3A] leading-snug">
                  <Link
                    to={`/industries#${sector.id}`}
                    className="group-hover:text-[#9B6140] transition-colors after:absolute after:inset-0 focus:outline-none"
                  >
                    {sector.name}
                  </Link>
                </h3>
              </div>
              <p className="mt-4 text-[13.5px] leading-relaxed text-[#5D5C5A]">
                {sector.summary}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="pt-8 flex justify-end">
          <Link
            to="/industries"
            className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#252B3A] hover:text-[#9B6140] transition-colors"
          >
            <span>Explore Industry Applications</span>
            <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
