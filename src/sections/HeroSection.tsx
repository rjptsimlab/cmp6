import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../config/siteConfig';
import { HeroEntrance } from '../animations/Reveal';
import { SafeImage } from '../components/SafeImage';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mediaWrapRef.current || !sectionRef.current) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        mediaWrapRef.current,
        { y: 0, scale: 1.03 },
        {
          y: 36,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F7F4EE] pt-24 md:pt-32 pb-12 md:pb-16 overflow-hidden jali-grid-subtle"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Top editorial proposition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 md:pb-14">
          <HeroEntrance className="lg:col-span-8 space-y-5">
            <p className="text-[13px] font-medium text-[#9B6140]">
              Uttar Pradesh, India · Software &amp; Technology
            </p>
            <h1 className="text-[clamp(2.35rem,4.6vw,4.15rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#252B3A]">
              Building Technology for a Better Tomorrow.
            </h1>
          </HeroEntrance>

          <HeroEntrance delay={0.08} className="lg:col-span-4 space-y-6 lg:pb-1.5">
            <p className="text-[15px] md:text-[16px] leading-[1.65] text-[#5D5C5A]">
              We are a technology company from Uttar Pradesh, creating practical digital
              solutions that help businesses and organizations move forward.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                to="/services"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-[14px] font-medium text-[#F7F4EE] bg-[#252B3A] hover:bg-[#1B202C] transition-colors duration-200 rounded-[2px] whitespace-nowrap shrink-0"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="nav-underline text-[14px] font-medium text-[#252B3A] hover:text-[#9B6140] transition-colors whitespace-nowrap shrink-0"
              >
                Let’s Talk
              </Link>
            </div>
          </HeroEntrance>
        </div>

        {/* Full-bleed architectural focal photograph with balanced arch framing */}
        <HeroEntrance delay={0.14}>
          <div className="relative overflow-hidden bg-[#E9E5DE] border border-[#D9CBB9]/60 aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/9]">
            <div ref={mediaWrapRef} className="w-full h-[108%] -mt-[4%] will-change-transform">
              <SafeImage
                src={siteConfig.media.heroArchitecture}
                alt="Minimalist contemporary sandstone courtyard colonnade with Awadh-inspired geometric arches bathed in morning daylight"
                aspectClassName="w-full h-full"
                className="object-[50%_42%]"
                loading="eager"
                fetchPriority="high"
                fallbackTitle="Kshetra Systems — Architectural Studio"
              />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-4 text-[13px] text-[#6E6B66]">
            <span className="font-serif italic text-[16.5px] text-[#252B3A]">{siteConfig.tagline}</span>
            <span>Modern thinking · Grounded in origin</span>
          </div>
        </HeroEntrance>
      </div>
    </section>
  );
}
