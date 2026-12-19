import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { ErrorBoundary } from '../components/ErrorBoundary';

const HomePage = lazy(() => import('../pages/HomePage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const ServicesPage = lazy(() => import('../pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('../pages/ServiceDetailPage'));
const SolutionsPage = lazy(() => import('../pages/SolutionsPage'));
const IndustriesPage = lazy(() => import('../pages/IndustriesPage'));
const WorkPage = lazy(() => import('../pages/WorkPage'));
const InsightsPage = lazy(() => import('../pages/InsightsPage'));
const ArticleDetailPage = lazy(() => import('../pages/ArticleDetailPage'));
const ApproachPage = lazy(() => import('../pages/ApproachPage'));
const ProjectBriefPage = lazy(() => import('../pages/ProjectBriefPage'));
const ProjectDetailPage = lazy(() => import('../pages/ProjectDetailPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const CareersPage = lazy(() => import('../pages/CareersPage'));
const PartnershipsPage = lazy(() => import('../pages/PartnershipsPage'));
const FaqPage = lazy(() => import('../pages/FaqPage'));
const LegalPage = lazy(() => import('../pages/LegalPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

function RouteLoadingFallback() {
  return (
    <div className="min-h-[60vh] bg-[#F7F4EE] flex items-center justify-center px-6">
      <p className="text-[13.5px] text-[#6E6B66]">Loading page…</p>
    </div>
  );
}

export function AppRouter() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/solutions" element={<SolutionsPage />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/insights/:slug" element={<ArticleDetailPage />} />
              <Route path="/approach" element={<ApproachPage />} />
              <Route path="/project-brief" element={<ProjectBriefPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/careers/:slug" element={<CareersPage />} />
              <Route path="/partnerships" element={<PartnershipsPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/privacy" element={<LegalPage type="privacy" />} />
              <Route path="/terms" element={<LegalPage type="terms" />} />
              <Route path="/cookies" element={<LegalPage type="cookies" />} />
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
