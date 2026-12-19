import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/contentRepository';
import { Reveal } from '../animations/Reveal';

export function ServicesSection() {
  return (
    <section className="bg-[#F7F4EE] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E9E5DE]">
            <div className="space-y-4 max-w-2xl">
              <p className="text-[13px] font-medium text-[#9B6140]">What We Do</p>
              <h2 className="text-[clamp(1.85rem,3vw,2.65rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#252B3A]">
                Solutions Built Around Real Needs.
              </h2>
            </div>
            <Link
              to="/services"
              className="nav-underline text-[14px] font-medium text-[#252B3A] hover:text-[#9B6140] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              View All Services
            </Link>
          </div>
        </Reveal>

        {/* Clean architectural numbered service grid (asymmetric column balance, hairline borders) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-[#E9E5DE]">
          {services.map((service, idx) => (
            <Reveal
              key={service.slug}
              delay={(idx % 3) * 0.05}
              className={`accent-sweep group flex flex-col justify-between p-7 md:p-9 border-t border-[#E9E5DE] ${
                idx % 3 !== 2 ? 'lg:border-r' : ''
              } ${idx % 2 === 0 ? 'md:border-r lg:border-r' : 'md:border-r-0'} transition-colors duration-250 hover:bg-[#FFFFFF]`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between text-[13px] text-[#6E6B66]">
                  <span className="tabular-nums font-medium text-[#9B6140]">{service.index}</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#6E6B66] transition-transform duration-250 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9B6140]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-[20px] font-medium leading-snug text-[#252B3A]">
                  <Link
                    to={`/services/${service.slug}`}
                    className="focus:outline-none after:absolute after:inset-0"
                  >
                    {service.title}
                  </Link>
                </h3>

                <p className="text-[14.5px] leading-[1.65] text-[#5D5C5A]">
                  {service.summary}
                </p>
              </div>

              <ul className="mt-7 pt-5 border-t border-[#E9E5DE] space-y-1.5 text-[13px] text-[#5D5C5A]">
                {service.capabilities.slice(0, 4).map((cap) => (
                  <li key={cap}>{cap}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
