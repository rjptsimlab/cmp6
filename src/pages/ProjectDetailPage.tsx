import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getProjectBySlug } from '../data/contentRepository';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../animations/Reveal';
import { CtaBand } from '../components/CtaBand';
import NotFoundPage from './NotFoundPage';

export default function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const project = getProjectBySlug(slug);

  useDocumentMeta({
    title: project ? `${project.name} (${project.label})` : 'Project Not Found',
    description: project
      ? project.shortDescription
      : 'Explore our concept software studies.',
    path: `/projects/${slug}`,
  });

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <>
      <PageHeader
        kicker={`${project.label} · ${project.industry} · ${project.type}`}
        title={project.name}
        description={project.shortDescription}
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Work', to: '/work' },
          { label: project.name },
        ]}
      />

      <section className="bg-[#FFFFFF] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 space-y-16">
          <SafeImage
            src={project.image}
            alt={project.imageAlt}
            aspectClassName="aspect-[16/9] max-h-[540px] w-full"
            fallbackTitle={project.name}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-8 space-y-10">
              <div className="space-y-4">
                <h2 className="text-[24px] font-medium text-[#252B3A]">Concept Overview</h2>
                <p className="text-[16px] leading-[1.75] text-[#5D5C5A]">{project.overview}</p>
              </div>

              <div className="pt-8 border-t border-[#E9E5DE] space-y-4">
                <h2 className="text-[22px] font-medium text-[#252B3A]">Problem Framing</h2>
                <p className="text-[15.5px] leading-[1.72] text-[#5D5C5A]">
                  {project.problemStatement}
                </p>
              </div>

              <div className="pt-8 border-t border-[#E9E5DE] grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <h3 className="text-[19px] font-medium text-[#252B3A]">Proposed Architecture</h3>
                  <ul className="space-y-2.5 text-[14.5px] leading-[1.65] text-[#5D5C5A]">
                    {project.proposedArchitecture.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3">
                  <h3 className="text-[19px] font-medium text-[#252B3A]">Key Capabilities</h3>
                  <ul className="space-y-2.5 text-[14.5px] leading-[1.65] text-[#5D5C5A]">
                    {project.keyCapabilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8 border-t border-[#E9E5DE] space-y-3">
                <h2 className="text-[21px] font-medium text-[#252B3A]">
                  Development Considerations
                </h2>
                <ul className="space-y-2.5 text-[15px] leading-[1.65] text-[#5D5C5A]">
                  {project.developmentConsiderations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#F7F4EE] border border-[#E9E5DE] p-7 space-y-5">
                <div className="space-y-1">
                  <p className="text-[12px] text-[#6E6B66]">Classification</p>
                  <p className="text-[15px] font-medium text-[#9B6140]">{project.label}</p>
                </div>
                <div className="space-y-1 pt-4 border-t border-[#E9E5DE]">
                  <p className="text-[12px] text-[#6E6B66]">Sector</p>
                  <p className="text-[15px] text-[#252B3A]">{project.industry}</p>
                </div>
                <div className="space-y-1 pt-4 border-t border-[#E9E5DE]">
                  <p className="text-[12px] text-[#6E6B66]">Format</p>
                  <p className="text-[15px] text-[#252B3A]">{project.type}</p>
                </div>
                <div className="space-y-1 pt-4 border-t border-[#E9E5DE]">
                  <p className="text-[12px] text-[#6E6B66]">Planned Stack</p>
                  <p className="text-[14.5px] text-[#252B3A]">
                    {project.technologies.join(' · ')}
                  </p>
                </div>
                <div className="space-y-1 pt-4 border-t border-[#E9E5DE]">
                  <p className="text-[12px] text-[#6E6B66]">Outcome Note</p>
                  <p className="text-[13.5px] leading-relaxed text-[#5D5C5A]">
                    {project.outcomeNote}
                  </p>
                </div>
              </div>

              <Link
                to="/work"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#252B3A] hover:text-[#9B6140]"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Work &amp; Concepts</span>
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Want to explore a similar system for your organization?"
        description="Share your requirements and we can walk through how a tailored version would take shape."
      />
    </>
  );
}
