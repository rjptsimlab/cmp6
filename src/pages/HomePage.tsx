import { siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HeroSection } from '../sections/HeroSection';
import { IntroSection } from '../sections/IntroSection';
import { ServicesSection } from '../sections/ServicesSection';
import { PhilosophySection } from '../sections/PhilosophySection';
import { OriginSection } from '../sections/OriginSection';
import { ApproachSection } from '../sections/ApproachSection';
import { IndustriesSection } from '../sections/IndustriesSection';
import { WorkSection } from '../sections/WorkSection';
import { TechStackSection } from '../sections/TechStackSection';
import { InsightsPreviewSection } from '../sections/InsightsPreviewSection';
import { CtaBand } from '../components/CtaBand';

export default function HomePage() {
  useDocumentMeta({
    title: `${siteConfig.name} — Software & Technology From Uttar Pradesh`,
    description:
      'Kshetra Systems is a software and technology company from Uttar Pradesh, India, building practical digital solutions for modern businesses and organizations.',
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: siteConfig.name,
      description: siteConfig.description,
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
      },
      slogan: siteConfig.tagline,
    },
  });

  return (
    <>
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <PhilosophySection />
      <OriginSection />
      <ApproachSection />
      <IndustriesSection />
      <WorkSection />
      <TechStackSection />
      <InsightsPreviewSection />
      <CtaBand variant="terracotta" />
    </>
  );
}
