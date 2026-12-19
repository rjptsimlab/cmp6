import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from '../animations/Reveal';

export function ApproachSection() {
  return (
    <section className="bg-[#F7F4EE] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E9E5DE]">
            <div className="space-y-4 max-w-2xl">
              <p className="text-[13px] font-medium text-[#9B6140]">Our Development Approach</p>
              <h2 className="text-[clamp(1.85rem,3vw,2.65rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#252B3A]">
                From an Idea to Something That Works.
              </h2>
            </div>
            <Link
              to="/approach"
              className="nav-underline text-[14px] font-medium text-[#252B3A] hover:text-[#9B6140] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              How We Work
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0 pt-12">
          {siteConfig.process.map((stage, idx) => (
            <Reveal
              key={stage.index}
              delay={idx * 0.06}
              className={`group flex flex-col justify-between space-y-6 ${
                idx !== 0 ? 'lg:pl-8 lg:border-l lg:border-[#E9E5DE]' : ''
              } ${idx !== siteConfig.process.length - 1 ? 'lg:pr-8' : ''}`}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-[13px] tabular-nums">
                  <span className="font-semibold text-[#9B6140]">{stage.index}</span>
                  <span
                    className="h-px flex-1 bg-[#D9CBB9] transition-colors duration-300 group-hover:bg-[#9B6140]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-[22px] font-medium text-[#252B3A] transition-colors duration-200 group-hover:text-[#9B6140]">
                  {stage.title}
                </h3>
                <p className="text-[14.5px] leading-[1.68] text-[#5D5C5A]">
                  {stage.summary}
                </p>
              </div>
              <p className="text-[12.5px] text-[#6E6B66] pt-4 border-t border-[#E9E5DE]">
                {stage.deliverables}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
