import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Mail, Share2 } from 'lucide-react';
import { articles, getArticleBySlug } from '../data/contentRepository';
import { siteConfig } from '../config/siteConfig';
import { trackEvent } from '../utils/analytics';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { ArticleDiagram } from '../components/ArticleDiagram';
import { CodeBlock } from '../components/CodeBlock';
import { CtaBand } from '../components/CtaBand';
import NotFoundPage from './NotFoundPage';

export default function ArticleDetailPage() {
  const { slug = '' } = useParams();
  const article = getArticleBySlug(slug);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useDocumentMeta({
    title: article ? article.title : 'Article Not Found',
    description: article ? article.subtitle : 'Technology insights from Kshetra Systems.',
    path: `/insights/${slug}`,
    type: article ? 'article' : 'website',
    image: article?.coverImage,
    jsonLd: article
      ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          alternativeHeadline: article.subtitle,
          description: article.excerpt,
          datePublished: article.publishedDate,
          articleSection: article.category,
          author: { '@type': 'Organization', name: article.author },
          publisher: { '@type': 'Organization', name: siteConfig.name },
        }
      : undefined,
  });

  useEffect(() => {
    if (article) {
      trackEvent('article_view', { slug: article.slug, category: article.category });
    }
  }, [article]);

  useEffect(() => {
    const updateProgress = () => {
      const el = document.documentElement;
      const scrollTop = window.scrollY || el.scrollTop;
      const maxScroll = el.scrollHeight - el.clientHeight;
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [slug]);

  if (!article) {
    return <NotFoundPage />;
  }

  const related = articles.filter((a) => article.relatedSlugs.includes(a.slug));
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(article.title);

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Subtle Reading Progress Indicator beneath fixed header */}
      <div
        className="fixed top-16 md:top-20 inset-x-0 h-[2px] z-30 bg-[#E9E5DE]/60 pointer-events-none"
        role="progressbar"
        aria-label="Article reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <div
          className="h-full bg-[#B87955] origin-left transition-transform duration-100"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>

      <PageHeader
        kicker={`${article.category} · ${article.readingTime} · ${article.publishedDate}`}
        title={article.title}
        description={article.subtitle}
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Knowledge Centre', to: '/insights' },
          { label: article.category },
        ]}
      />

      <article className="bg-[#FFFFFF] py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Desktop sticky Table of Contents & Share */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 space-y-8">
              <div className="space-y-3 pb-6 border-b border-[#E9E5DE]">
                <p className="text-[12px] font-semibold text-[#252B3A]">Contents</p>
                <nav className="flex flex-col space-y-2.5 text-[13.5px] text-[#5D5C5A]" aria-label="Article sections">
                  {article.sections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="hover:text-[#9B6140] transition-colors leading-snug"
                    >
                      {s.heading}
                    </a>
                  ))}
                  <a href="#key-takeaways" className="hover:text-[#9B6140] transition-colors">
                    Key Takeaways
                  </a>
                  {article.references.length > 0 && (
                    <a href="#references" className="hover:text-[#9B6140] transition-colors">
                      References
                    </a>
                  )}
                </nav>
              </div>

              <div className="space-y-3 text-[13px]">
                <p className="text-[12px] font-semibold text-[#252B3A]">Share</p>
                <div className="flex flex-col items-start gap-2.5 text-[#5D5C5A]">
                  <button
                    type="button"
                    onClick={handleCopyShare}
                    className="inline-flex items-center gap-2 hover:text-[#252B3A] transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#9B6140]" aria-hidden="true" /> : <Share2 className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{copied ? 'Link copied' : 'Copy link'}</span>
                  </button>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#252B3A] transition-colors"
                  >
                    Share on LinkedIn
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#252B3A] transition-colors"
                  >
                    Share on X
                  </a>
                  <a
                    href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#252B3A] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Email link</span>
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Main editorial reading column */}
          <div className="lg:col-span-8 space-y-10 max-w-[74ch]">
            <SafeImage
              src={article.coverImage}
              alt={article.coverAlt}
              aspectClassName="aspect-[16/9]"
              fallbackTitle={article.title}
            />

            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E9E5DE] text-[13.5px] text-[#6E6B66]">
              <span>
                By <span className="text-[#252B3A] font-medium">{article.author}</span> ·{' '}
                {article.publishedDate}
              </span>
              <span className="text-[#9B6140] font-medium">
                {article.topics.join(' · ')}
              </span>
            </div>

            {/* Introduction */}
            <p className="font-serif text-[22px] md:text-[25px] leading-[1.48] text-[#252B3A]">
              {article.introduction}
            </p>

            {/* Mobile Share Row */}
            <div className="flex lg:hidden flex-wrap items-center gap-4 py-3 border-y border-[#E9E5DE] text-[13px] text-[#5D5C5A]">
              <button
                type="button"
                onClick={handleCopyShare}
                className="inline-flex items-center gap-1.5 font-medium text-[#252B3A]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#9B6140]" aria-hidden="true" /> : <Share2 className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{copied ? 'Copied' : 'Copy link'}</span>
              </button>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
              >
                Email
              </a>
            </div>

            {/* Sections */}
            <div className="space-y-12">
              {article.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28 space-y-4">
                  <h2 className="text-[23px] md:text-[26px] font-medium leading-snug text-[#252B3A]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p) => (
                    <p key={p} className="text-[16px] md:text-[16.5px] leading-[1.78] text-[#5D5C5A]">
                      {p}
                    </p>
                  ))}
                  {section.diagramId && <ArticleDiagram id={section.diagramId} />}
                  {section.codeExample && <CodeBlock example={section.codeExample} />}
                </section>
              ))}
            </div>

            {/* Key Takeaways */}
            <section
              id="key-takeaways"
              className="scroll-mt-28 bg-[#F7F4EE] border border-[#E9E5DE] p-7 md:p-8 space-y-4"
            >
              <h2 className="text-[19px] font-medium text-[#252B3A]">Key Takeaways</h2>
              <ul className="space-y-2.5 text-[15px] leading-[1.65] text-[#5D5C5A]">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="text-[#9B6140] font-semibold mt-0.5" aria-hidden="true">—</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* References (official docs & standards only) */}
            {article.references.length > 0 && (
              <section
                id="references"
                className="scroll-mt-28 pt-8 border-t border-[#E9E5DE] space-y-4"
              >
                <h2 className="text-[19px] font-medium text-[#252B3A]">References &amp; Further Reading</h2>
                <ul className="space-y-3 text-[14.5px]">
                  {article.references.map((ref) => (
                    <li key={ref.url} className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E9E5DE]/70 last:border-b-0">
                      <div>
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#252B3A] font-medium hover:text-[#9B6140] transition-colors inline-flex items-center gap-1"
                        >
                          <span>{ref.title}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                        <p className="text-[12.5px] text-[#6E6B66]">{ref.source}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Related Content */}
            {related.length > 0 && (
              <div className="pt-10 border-t border-[#E9E5DE] space-y-5">
                <h3 className="text-[19px] font-medium text-[#252B3A]">Related Guides</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/insights/${item.slug}`}
                      className="p-6 bg-[#F7F4EE] border border-[#E9E5DE] hover:bg-[#FFFFFF] transition-colors space-y-2"
                    >
                      <p className="text-[12px] text-[#9B6140] font-medium">
                        {item.category} · {item.readingTime}
                      </p>
                      <p className="text-[16px] font-medium text-[#252B3A] leading-snug">
                        {item.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4">
              <Link
                to="/insights"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#252B3A] hover:text-[#9B6140]"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Knowledge Centre</span>
              </Link>
            </div>
          </div>
        </div>
      </article>

      <CtaBand variant="indigo" />
    </>
  );
}
