import { siteConfig } from '../config/siteConfig';
import { Reveal } from '../animations/Reveal';

export function PhilosophySection() {
  return (
    <section className="bg-[#252B3A] text-[#F7F4EE] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-14 border-b border-[#F7F4EE]/14">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-[13px] font-medium text-[#D9CBB9]">Our Philosophy</p>
              <h2 className="text-[clamp(1.85rem,3vw,2.65rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#F7F4EE]">
                Simple Thinking. Strong Foundations.
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="font-serif italic text-[24px] md:text-[28px] leading-[1.35] text-[#D9CBB9]">
                “Technology that makes a difference begins with restraint, honest problem-solving,
                and respect for the people who depend on it.”
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pt-14">
          {siteConfig.principles.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.06} className="space-y-4">
              <span className="block text-[13px] font-medium text-[#D49B76] tabular-nums">
                {item.index}
              </span>
              <h3 className="text-[20px] font-medium text-[#F7F4EE]">{item.title}</h3>
              <p className="text-[14.5px] leading-[1.68] text-[#D9CBB9]">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
