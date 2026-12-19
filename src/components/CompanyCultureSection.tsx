import { siteConfig } from '../config/siteConfig';
import { Reveal } from '../animations/Reveal';

export function CompanyCultureSection() {
  return (
    <section className="bg-[#F7F4EE] py-20 md:py-24 border-b border-[#E9E5DE]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 space-y-12">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-[13px] font-medium text-[#9B6140]">Company Culture</p>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.35rem)] font-medium leading-[1.15] text-[#252B3A]">
              How We Think, Collaborate, and Build Together.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-relaxed text-[#5D5C5A]">
              Authentic team photography will be added here only once approved by actual team
              members—we do not publish stock portraits as fictional staff.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E9E5DE]">
          {siteConfig.culturePillars.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={(idx % 3) * 0.04}
              className="p-7 md:p-8 border-r border-b border-[#E9E5DE] bg-[#FFFFFF] space-y-3"
            >
              <span className="text-[12.5px] font-medium text-[#9B6140] tabular-nums">
                {item.index}
              </span>
              <h3 className="text-[18.5px] font-medium text-[#252B3A] leading-snug">
                {item.title}
              </h3>
              <p className="text-[14.5px] leading-[1.68] text-[#5D5C5A]">
                {item.description}
              </p>
            </Reveal>
          ))}

          {/* Honest architectural placeholder cell balancing the 3x2 grid */}
          <div className="p-7 md:p-8 border-r border-b border-[#E9E5DE] bg-[#EFEAE1]/60 flex flex-col justify-between space-y-4">
            <p className="text-[12.5px] font-medium text-[#6E6B66]">Team Imagery</p>
            <p className="font-serif italic text-[20px] leading-snug text-[#252B3A]">
              “Real people, photographed with consent, when ready for public sharing.”
            </p>
            <p className="text-[12.5px] text-[#6E6B66]">
              Editable media slot in site configuration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
