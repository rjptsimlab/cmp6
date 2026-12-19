import { siteConfig } from '../config/siteConfig';
import { Reveal } from '../animations/Reveal';

export function TechStackSection() {
  return (
    <section className="bg-[#FFFFFF] border-t border-[#E9E5DE] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-[13px] font-medium text-[#9B6140]">Technology Stack</p>
              <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#252B3A]">
                Choosing the Right Tools for the Right Problem.
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#5D5C5A]">
                We favor dependable, widely supported technologies over fleeting trends—picking
                the simplest stack that serves your requirements cleanly.
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-[#E9E5DE]">
              {siteConfig.techStack.map((row) => (
                <div
                  key={row.category}
                  className="group grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-5 -mx-3 px-3 border-b border-[#E9E5DE] items-baseline transition-colors duration-200 hover:bg-[#F7F4EE]/75"
                >
                  <div className="sm:col-span-3 text-[14px] font-semibold text-[#252B3A] transition-colors duration-200 group-hover:text-[#9B6140]">
                    {row.category}
                  </div>
                  <div className="sm:col-span-5 text-[15px] font-medium text-[#202124]">
                    {row.items}
                  </div>
                  <div className="sm:col-span-4 text-[13.5px] leading-relaxed text-[#5D5C5A]">
                    {row.note}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
