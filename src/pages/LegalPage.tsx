import { siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'cookies';
}

export default function LegalPage({ type }: LegalPageProps) {
  const title =
    type === 'privacy'
      ? 'Privacy Policy'
      : type === 'terms'
      ? 'Terms and Conditions'
      : 'Cookie Policy';

  const path = type === 'privacy' ? '/privacy' : type === 'terms' ? '/terms' : '/cookies';

  useDocumentMeta({
    title,
    description: `Editable ${title.toLowerCase()} template for ${siteConfig.name}. Review with legal counsel before production launch.`,
    path,
  });

  return (
    <>
      <PageHeader
        kicker="Legal & Disclosures"
        title={title}
        description="Editable policy template prepared for prototype review. Confirm legal entity details and review with qualified counsel before public launch."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: title }]}
      />

      <section className="bg-[#FFFFFF] py-16 md:py-24">
        <div className="max-w-[780px] mx-auto px-6 md:px-10 space-y-10 text-[15.5px] leading-[1.75] text-[#5D5C5A]">
          {type === 'privacy' && (
            <>
              <div className="space-y-3">
                <h2 className="text-[22px] font-medium text-[#252B3A]">1. Prototype Mode Disclosure</h2>
                <p>
                  This prototype of the {siteConfig.name} website does not send form submissions to
                  any external server, email provider, or database. Personal information and selected
                  resume filenames are validated in temporary browser memory only and are not stored
                  in <code>localStorage</code>.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="text-[22px] font-medium text-[#252B3A]">2. Intended Data Collection (Production)</h2>
                <p>
                  Once connected to a production backend, contact and profile fields submitted
                  voluntarily will be used solely to respond to business enquiries, prepare project
                  estimates, or review future opportunities.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="text-[22px] font-medium text-[#252B3A]">3. Contact &amp; Grievance Information</h2>
                <p>
                  Legal Entity: {siteConfig.legalName}. Official privacy / grievance contact
                  (editable placeholder):{' '}
                  <span className="text-[#252B3A] font-medium">{siteConfig.contact.grievanceEmail}</span>.
                </p>
              </div>
            </>
          )}

          {type === 'terms' && (
            <>
              <div className="space-y-3">
                <h2 className="text-[22px] font-medium text-[#252B3A]">1. Scope of Information</h2>
                <p>
                  Content on this website describes {siteConfig.name}, its planned service areas,
                  engineering principles, and internal concept studies. Nothing on this site forms a
                  binding price quote or delivery guarantee.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="text-[22px] font-medium text-[#252B3A]">2. Concept Projects &amp; Placeholders</h2>
                <p>
                  Entries marked as Concept Projects or editable placeholders are illustrative only
                  and do not represent completed client engagements, certifications, or authorized
                  endorsements.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="text-[22px] font-medium text-[#252B3A]">3. Intellectual Property</h2>
                <p>
                  Original text, layouts, brand marks, and generated visual assets belong to{' '}
                  {siteConfig.name} unless otherwise stated.
                </p>
              </div>
            </>
          )}

          {type === 'cookies' && (
            <>
              <div className="space-y-3">
                <h2 className="text-[22px] font-medium text-[#252B3A]">1. Current Cookie Usage</h2>
                <p>
                  This prototype does not set third-party advertising cookies, cross-site trackers,
                  or active analytics scripts. An optional analytics adapter is present in code but
                  remains disabled until formally configured and consented.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="text-[22px] font-medium text-[#252B3A]">2. Browser Controls</h2>
                <p>
                  If essential cookies or analytics tools are introduced in production, this policy
                  should be updated to list their purpose, duration, and consent preferences before
                  enabling them.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
