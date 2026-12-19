import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found.',
    path: '/404',
  });

  return (
    <section className="bg-[#F7F4EE] min-h-[75vh] flex items-center pt-20 pb-20">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 w-full">
        <div className="max-w-xl space-y-6">
          <p className="text-[13px] font-medium text-[#9B6140] tabular-nums">404</p>
          <h1 className="text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] text-[#252B3A]">
            This page could not be found.
          </h1>
          <p className="text-[16px] leading-[1.68] text-[#5D5C5A]">
            The address you followed may have moved or no longer exists. Return home or browse our
            services to continue.
          </p>
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-medium text-[#F7F4EE] bg-[#252B3A] hover:bg-[#31384B] transition-colors rounded-[2px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
            <Link
              to="/services"
              className="nav-underline text-[14px] font-medium text-[#252B3A]"
            >
              View Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
