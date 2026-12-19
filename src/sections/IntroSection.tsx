import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from '../animations/Reveal';
import { SafeImage } from '../components/SafeImage';

export function IntroSection() {
  return (
    <section className="bg-[#FFFFFF] border-y border-[#E9E5DE] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <Reveal className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <p className="text-[13px] font-medium text-[#9B6140]">Introduction</p>
              <h2 className="text-[clamp(1.85rem,3vw,2.65rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#252B3A]">
                Technology Should Make Things Simpler.
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#5D5C5A] max-w-[58ch]">
                Most software fails its users not because it lacks features, but because it
                forgets the everyday realities of the people using it. We approach technology as
                craft and structure—listening closely, removing unnecessary noise, and building
                tools that feel dependable from the very first day.
              </p>
              <p className="text-[16px] leading-[1.7] text-[#5D5C5A] max-w-[58ch]">
                Whether designing a new digital platform, modernizing internal operations, or
                shaping a company’s online presence, our focus stays constant: useful systems
                engineered with calm discipline and long-term care.
              </p>
            </div>

            <div className="pt-6 border-t border-[#E9E5DE] flex flex-wrap items-center justify-between gap-4">
              <p className="font-serif italic text-[21px] text-[#252B3A]">
                Simple ideas. Powerful technology.
              </p>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#252B3A] hover:text-[#9B6140] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Read About Us</span>
                <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <SafeImage
              src={siteConfig.media.introWorkspace}
              alt="Minimalist architectural design studio desk in soft daylight with laptop, notebook, and recessed arched plaster wall"
              aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full"
              containerClassName="border border-[#E9E5DE]"
              fallbackTitle="Quiet Craft & Engineering"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
