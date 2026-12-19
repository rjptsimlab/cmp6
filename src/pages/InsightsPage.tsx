import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { articles, knowledgeCategories } from '../data/contentRepository';
import type { KnowledgeCategory } from '../data/types';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../animations/Reveal';
import { CtaBand } from '../components/CtaBand';

type FilterCategory = 'All' | KnowledgeCategory;

export default function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [query, setQuery] = useState('');

  useDocumentMeta({
    title: 'Knowledge Centre & Technology Insights',
    description:
      'Original architectural essays and practical guides across software engineering, AI, web and mobile development, product design, automation, cloud, and creative coding.',
    path: '/insights',
  });

  const normalized = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return articles.filter((article) => {
      const matchCategory =
        selectedCategory === 'All' ||
        article.category === selectedCategory ||
        article.topics.includes(selectedCategory);

      const matchQuery =
        !normalized ||
        article.title.toLowerCase().includes(normalized) ||
        article.subtitle.toLowerCase().includes(normalized) ||
        article.category.toLowerCase().includes(normalized) ||
        article.introduction.toLowerCase().includes(normalized) ||
        article.keyTakeaways.some((t) => t.toLowerCase().includes(normalized));

      return matchCategory && matchQuery;
    });
  }, [selectedCategory, normalized]);

  const showFeatured = selectedCategory === 'All' && !normalized && filtered.length > 0;
  const featured = showFeatured ? filtered[0] : null;
  const listArticles = showFeatured ? filtered.slice(1) : filtered;

  return (
    <>
      <PageHeader
        kicker="Knowledge Centre"
        title="Technology Insights & Practical Architecture."
        description="Reviewed notes, diagrams, and engineering guides written to clarify real software decisions—without hype, filler, or fabricated research."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Knowledge Centre' }]}
      />

      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 space-y-12">
          {/* Search + 9-Category Filter Bar */}
          <div className="space-y-6 pb-8 border-b border-[#E9E5DE]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative w-full md:max-w-md">
                <Search
                  className="w-4 h-4 text-[#6E6B66] absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles, topics, or takeaways"
                  aria-label="Search Knowledge Centre articles"
                  className="w-full bg-[#F7F4EE] border border-[#E9E5DE] pl-10 pr-10 py-2.5 text-[14.5px] text-[#202124] placeholder:text-[#6E6B66] focus:outline-none focus:border-[#252B3A] rounded-[2px]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E6B66] hover:text-[#252B3A]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <p className="text-[13px] text-[#6E6B66] tabular-nums">
                Showing <span className="text-[#252B3A] font-medium">{filtered.length}</span> of{' '}
                {articles.length} guides
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter articles by category"
            >
              {(['All', ...knowledgeCategories] as FilterCategory[]).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 text-[13px] font-medium rounded-[2px] transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#252B3A] text-[#F7F4EE]'
                        : 'bg-[#F7F4EE] text-[#5D5C5A] hover:text-[#252B3A]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Lead Essay (when browsing all) */}
          {featured && (
            <Reveal>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-12 border-b border-[#E9E5DE]">
                <Link
                  to={`/insights/${featured.slug}`}
                  className="lg:col-span-7 block overflow-hidden bg-[#EFEAE1] group"
                >
                  <SafeImage
                    src={featured.coverImage}
                    alt={featured.coverAlt}
                    aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    fallbackTitle={featured.title}
                  />
                </Link>

                <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#6E6B66]">
                      <span className="text-[#9B6140] font-medium">Featured · {featured.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featured.readingTime}</span>
                    </div>
                    <h2 className="text-[clamp(1.65rem,2.6vw,2.2rem)] font-medium leading-[1.18] text-[#252B3A]">
                      <Link
                        to={`/insights/${featured.slug}`}
                        className="hover:text-[#9B6140] transition-colors"
                      >
                        {featured.title}
                      </Link>
                    </h2>
                    <p className="font-serif italic text-[20px] leading-snug text-[#5D5C5A]">
                      {featured.subtitle}
                    </p>
                    <p className="text-[15px] leading-[1.7] text-[#5D5C5A]">
                      {featured.excerpt}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E9E5DE] flex items-center justify-between gap-4">
                    <span className="text-[12.5px] text-[#6E6B66] tabular-nums">
                      {featured.publishedDate}
                    </span>
                    <Link
                      to={`/insights/${featured.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium bg-[#252B3A] text-[#F7F4EE] hover:bg-[#31384B] transition-colors rounded-[2px]"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Filtered Article Grid */}
          {filtered.length === 0 ? (
            <div className="p-10 md:p-12 bg-[#F7F4EE] border border-[#E9E5DE] space-y-4 max-w-xl">
              <h2 className="text-[20px] font-medium text-[#252B3A]">
                No guides match that search.
              </h2>
              <p className="text-[14.5px] text-[#5D5C5A] leading-relaxed">
                Try clearing your keyword or selecting a different category above.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setQuery('');
                }}
                className="text-[13.5px] font-medium text-[#252B3A] underline underline-offset-4 hover:text-[#9B6140]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {listArticles.map((article, idx) => (
                <Reveal
                  key={article.slug}
                  delay={(idx % 3) * 0.04}
                  className="group flex flex-col justify-between space-y-5 pb-8 border-b border-[#E9E5DE]"
                >
                  <div className="space-y-4">
                    <Link
                      to={`/insights/${article.slug}`}
                      className="block overflow-hidden bg-[#EFEAE1]"
                    >
                      <SafeImage
                        src={article.coverImage}
                        alt={article.coverAlt}
                        aspectClassName="aspect-[16/10]"
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        fallbackTitle={article.title}
                      />
                    </Link>

                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#6E6B66]">
                        <span className="text-[#9B6140] font-medium">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readingTime}</span>
                      </div>

                      <h3 className="text-[20px] font-medium leading-snug text-[#252B3A]">
                        <Link
                          to={`/insights/${article.slug}`}
                          className="hover:text-[#9B6140] transition-colors"
                        >
                          {article.title}
                        </Link>
                      </h3>

                      <p className="text-[14px] leading-[1.65] text-[#5D5C5A]">
                        {article.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 flex items-center justify-between text-[13px]">
                    <span className="text-[#6E6B66] tabular-nums">{article.publishedDate}</span>
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1 font-medium text-[#252B3A] group-hover:text-[#9B6140] transition-colors"
                    >
                      <span>Read</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand
        heading="Planning a technical decision of your own?"
        description="Bring your context to a calm discussion or outline requirements in our Project Brief builder."
        buttonLabel="Start a Project Brief"
        to="/project-brief"
      />
    </>
  );
}
