import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../animations/Reveal';

interface CtaBandProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  to?: string;
  variant?: 'terracotta' | 'indigo';
}

export function CtaBand({
  heading = "Have an Idea? Let's Give It Direction.",
  description = 'Tell us what you want to build. Let’s explore how thoughtful technology can help bring it to life.',
  buttonLabel = 'Start a Conversation',
  to = '/contact',
  variant = 'indigo',
}: CtaBandProps) {
  const isTerracotta = variant === 'terracotta';

  return (
    <section
      className={
        isTerracotta
          ? 'relative overflow-hidden bg-[#9B6140] text-[#FFFFFF] py-20 md:py-24'
          : 'bg-[#F7F4EE] text-[#252B3A] border-t border-[#E9E5DE] py-20 md:py-28'
      }
    >
      {isTerracotta && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      )}
      <div className="relative max-w-[1280px] mx-auto px-6 md:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p
                className={`text-[13px] font-medium ${
                  isTerracotta ? 'text-[#F7F4EE]/90' : 'text-[#9B6140]'
                }`}
              >
                Begin a dialogue
              </p>
              <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.1] tracking-[-0.02em]">
                {heading}
              </h2>
              <p
                className={`text-[16px] leading-[1.68] max-w-xl ${
                  isTerracotta ? 'text-[#F7F4EE]/92' : 'text-[#5D5C5A]'
                }`}
              >
                {description}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to={to}
                className="group inline-flex items-center gap-3 px-7 py-4 text-[14px] font-medium rounded-[2px] whitespace-nowrap shrink-0 bg-[#252B3A] text-[#F7F4EE] hover:bg-[#1B202C] transition-colors duration-200"
              >
                <span>{buttonLabel}</span>
                <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
