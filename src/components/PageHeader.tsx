import { Link } from 'react-router-dom';
import { HeroEntrance } from '../animations/Reveal';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumb?: { label: string; to?: string }[];
}

export function PageHeader({ kicker, title, description, breadcrumb }: PageHeaderProps) {
  return (
    <section className="bg-[#F7F4EE] pt-28 md:pt-36 pb-14 md:pb-20 border-b border-[#E9E5DE] jali-grid-subtle">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <HeroEntrance className="space-y-6 max-w-4xl">
          {breadcrumb && breadcrumb.length > 0 && (
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#6E6B66]">
              {breadcrumb.map((item, idx) => (
                <span key={item.label} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {item.to ? (
                    <Link to={item.to} className="hover:text-[#252B3A] transition-colors">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-[#252B3A]">{item.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          <p className="text-[13px] font-medium text-[#9B6140]">{kicker}</p>
          <h1 className="text-[clamp(2.15rem,4vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#252B3A]">
            {title}
          </h1>
          <p className="text-[16px] md:text-[18px] leading-[1.65] text-[#5D5C5A] max-w-2xl">
            {description}
          </p>
        </HeroEntrance>
      </div>
    </section>
  );
}
