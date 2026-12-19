import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { articles } from '../data/contentRepository';
import { Reveal } from '../animations/Reveal';

export function InsightsPreviewSection() {
  return (
    <section className="bg-[#F7F4EE] border-t border-[#E9E5DE] py-20 md:py-24">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 space-y-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E9E5DE]">
            <div className="space-y-3 max-w-2xl">
              <p className="text-[13px] font-medium text-[#9B6140]">Insights &amp; Resources</p>
              <h2 className="text-[clamp(1.75rem,2.8vw,2.45rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#252B3A]">
                Clear Thinking Before You Build.
              </h2>
            </div>
            <Link
              to="/insights"
              className="nav-underline text-[14px] font-medium text-[#252B3A] hover:text-[#9B6140] whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              Read All Insights
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3">
          {articles.slice(0, 3).map((article, idx) => (
            <Reveal
              key={article.slug}
              delay={idx * 0.05}
              className={`group flex flex-col justify-between space-y-6 py-6 md:py-2 border-b border-[#E9E5DE] md:border-b-0 ${
                idx !== 0 ? 'md:pl-8 md:border-l md:border-[#E9E5DE]' : ''
              } ${idx !== 2 ? 'md:pr-8' : ''}`}
            >
              <div className="space-y-3">
                <p className="text-[12.5px] text-[#6E6B66]">
                  <span className="text-[#9B6140] font-medium">{article.category}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{article.readingTime}</span>
                </p>
                <h3 className="text-[20px] font-medium leading-snug text-[#252B3A]">
                  <Link
                    to={`/insights/${article.slug}`}
                    className="group-hover:text-[#9B6140] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="text-[14.5px] leading-[1.68] text-[#5D5C5A]">
                  {article.excerpt}
                </p>
              </div>
              <Link
                to={`/insights/${article.slug}`}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#252B3A] group-hover:text-[#9B6140] transition-colors"
              >
                <span>Read article</span>
                <ArrowRight className="w-3.5 h-3.5 arrow-nudge" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
