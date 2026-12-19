import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from '../animations/Reveal';
import { SafeImage } from '../components/SafeImage';
import { UttarPradeshMap } from '../components/UttarPradeshMap';

export function OriginSection() {
  return (
    <section className="bg-[#FFFFFF] border-b border-[#E9E5DE] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          <Reveal className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <p className="text-[13px] font-medium text-[#9B6140]">Why We Started</p>
              <h2 className="text-[clamp(1.85rem,3vw,2.65rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#252B3A]">
                An Idea That Started in Uttar Pradesh.
              </h2>
              <p className="text-[16px] leading-[1.72] text-[#5D5C5A] max-w-[54ch]">
                Every meaningful journey begins with an idea. Ours began in Uttar Pradesh, with a
                simple belief that meaningful technology can be created anywhere. We aim to build
                useful digital solutions, develop new ideas and contribute to a more connected and
                technology-driven future.
              </p>
              <p className="text-[15.5px] leading-[1.72] text-[#5D5C5A] max-w-[54ch]">
                Drawing subtle inspiration from the proportion, clarity, and endurance of regional
                architecture, we bring a grounded mindset to modern software engineering—building
                thoughtfully from Lucknow toward organizations everywhere.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#252B3A] hover:text-[#9B6140] transition-colors"
                >
                  <span>Explore Our Origin</span>
                  <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <dl className="border-t border-[#E9E5DE] divide-y divide-[#E9E5DE] text-[14px]">
              <div className="py-4 grid grid-cols-12 gap-4 items-baseline">
                <dt className="col-span-4 text-[12.5px] font-medium text-[#9B6140]">Origin</dt>
                <dd className="col-span-8 text-[#252B3A] font-medium">Lucknow, Uttar Pradesh, India</dd>
              </div>
              <div className="py-4 grid grid-cols-12 gap-4 items-baseline">
                <dt className="col-span-4 text-[12.5px] font-medium text-[#9B6140]">Ethos</dt>
                <dd className="col-span-8 text-[#5D5C5A]">Calm proportion, structural clarity, long-term stewardship</dd>
              </div>
              <div className="py-4 grid grid-cols-12 gap-4 items-baseline">
                <dt className="col-span-4 text-[12.5px] font-medium text-[#9B6140]">Perspective</dt>
                <dd className="col-span-8 text-[#5D5C5A]">Rooted locally, engineering for organizations anywhere</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 space-y-4">
            <div className="bg-[#F7F4EE] border border-[#E9E5DE] p-6 md:p-8">
              <UttarPradeshMap tone="light" />
            </div>
            <SafeImage
              src={siteConfig.media.originCourtyard}
              alt="Contemporary perforated sandstone geometric jali screen casting soft patterned sunlight on warm ivory wall"
              aspectClassName="aspect-[16/9]"
              containerClassName="border border-[#E9E5DE]"
              fallbackTitle="Architectural Inspiration — Uttar Pradesh"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
