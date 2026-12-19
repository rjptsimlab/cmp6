import { useState } from 'react';
import type { FormEvent } from 'react';
import { Check, Info } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { submitPartnershipEnquiry } from '../services/inquiryService';
import type { PartnershipSubmission } from '../data/types';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { CompanyContactCard } from '../components/CompanyContactCard';
import { Reveal } from '../animations/Reveal';

export default function PartnershipsPage() {
  useDocumentMeta({
    title: 'Partnerships & Collaborations',
    description:
      'Academic, technology, business, startup, and research collaboration opportunities with Kshetra Systems.',
    path: '/partnerships',
  });

  const [contactName, setContactName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [partnershipType, setPartnershipType] = useState<string>(siteConfig.partnerships[0].title);
  const [proposal, setProposal] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<PartnershipSubmission | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (
      !contactName.trim() ||
      !organization.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      proposal.trim().length < 20
    ) {
      setError('Please complete your name, organization, valid email, and a short proposal summary (20+ characters).');
      return;
    }
    if (!consent) {
      setError('Please confirm your consent for this prototype review submission.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const record = await submitPartnershipEnquiry({
        contactName: contactName.trim(),
        organization: organization.trim(),
        email: email.trim(),
        location: location.trim(),
        partnershipType,
        proposal: proposal.trim(),
        consent,
      });
      setSubmitted(record);
      setContactName('');
      setOrganization('');
      setEmail('');
      setLocation('');
      setProposal('');
      setConsent(false);
    } finally {
      setSubmitting(false);
    }
  };

  const fieldBase =
    'w-full bg-[#FFFFFF] border border-[#D9CBB9] px-4 py-3 text-[15px] text-[#202124] focus:outline-none focus:border-[#252B3A] rounded-[2px]';

  return (
    <>
      <PageHeader
        kicker="Partnerships"
        title="Building Thoughtful Collaborations Across Disciplines."
        description="We welcome practical conversations with universities, technology teams, businesses, founders, and applied researchers."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Partnerships' }]}
      />

      {/* Five Collaboration Tracks */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#E9E5DE]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 divide-y divide-[#E9E5DE]">
          {siteConfig.partnerships.map((track) => (
            <Reveal key={track.title} className="py-10 md:py-12 first:pt-2">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                <div className="lg:col-span-4 space-y-2">
                  <span className="text-[12.5px] font-medium text-[#9B6140] tabular-nums">
                    {track.index}
                  </span>
                  <h2 className="text-[24px] font-medium text-[#252B3A]">{track.title}</h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[15.5px] leading-[1.7] text-[#5D5C5A]">
                    {track.description}
                  </p>
                </div>
                <div className="lg:col-span-3 space-y-2">
                  <p className="text-[12.5px] font-semibold text-[#252B3A]">Potential Formats</p>
                  <p className="text-[13.5px] leading-relaxed text-[#6E6B66]">{track.examples}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setPartnershipType(track.title);
                      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                      document.getElementById('partnership-form')?.scrollIntoView({
                        behavior: prefersReduced ? 'auto' : 'smooth',
                      });
                    }}
                    className="pt-1 text-[13.5px] font-medium text-[#9B6140] hover:text-[#252B3A] underline underline-offset-4 transition-colors"
                  >
                    Select this track
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Dedicated Partnership Enquiry Form */}
      <section id="partnership-form" className="bg-[#F7F4EE] py-16 md:py-24 scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-[13px] font-medium text-[#9B6140]">Partnership Enquiry</p>
              <h2 className="text-[clamp(1.75rem,2.7vw,2.35rem)] font-medium text-[#252B3A]">
                Start a Collaboration Discussion.
              </h2>
            </div>

            <div className="flex items-start gap-3 p-4 bg-[#FFFFFF] border border-[#E9E5DE] text-[13px] text-[#5D5C5A]">
              <Info className="w-4 h-4 text-[#9B6140] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Demo mode: proposals are validated in temporary browser memory only—no personal
                data is stored in <code>localStorage</code> or sent externally.
              </p>
            </div>

            {submitted ? (
              <div
                className="p-8 bg-[#FFFFFF] border border-[#E9E5DE] space-y-4"
                role="status"
                aria-live="polite"
              >
                <div className="inline-flex items-center justify-center w-9 h-9 bg-[#252B3A] text-[#F7F4EE] rounded-[2px]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-[21px] font-medium text-[#252B3A]">
                  Proposal Validated (Demo Confirmation)
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[#5D5C5A]">
                  Thank you, {submitted.contactName} ({submitted.organization}). Your{' '}
                  <span className="font-medium text-[#252B3A]">{submitted.partnershipType}</span>{' '}
                  enquiry received reference{' '}
                  <span className="tabular-nums font-medium text-[#252B3A]">{submitted.id}</span>{' '}
                  in temporary memory.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="px-5 py-2.5 text-[13px] font-medium text-[#252B3A] border border-[#252B3A] rounded-[2px]"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5 bg-[#FFFFFF] border border-[#E9E5DE] p-7 md:p-9">
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="partner-hp">Leave blank</label>
                  <input
                    id="partner-hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="partner-name" className="block text-[13.5px] font-medium text-[#252B3A]">
                      Contact Name <span className="text-[#9B6140]">*</span>
                    </label>
                    <input
                      id="partner-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className={fieldBase}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="partner-org" className="block text-[13.5px] font-medium text-[#252B3A]">
                      Organization / Institution <span className="text-[#9B6140]">*</span>
                    </label>
                    <input
                      id="partner-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className={fieldBase}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="partner-email" className="block text-[13.5px] font-medium text-[#252B3A]">
                      Official Email <span className="text-[#9B6140]">*</span>
                    </label>
                    <input
                      id="partner-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={fieldBase}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="partner-location" className="block text-[13.5px] font-medium text-[#252B3A]">
                      City / Region
                    </label>
                    <input
                      id="partner-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Lucknow, India"
                      className={fieldBase}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="partner-type" className="block text-[13.5px] font-medium text-[#252B3A]">
                    Collaboration Area <span className="text-[#9B6140]">*</span>
                  </label>
                  <select
                    id="partner-type"
                    value={partnershipType}
                    onChange={(e) => setPartnershipType(e.target.value)}
                    className={fieldBase}
                  >
                    {siteConfig.partnerships.map((track) => (
                      <option key={track.title} value={track.title}>
                        {track.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="partner-proposal" className="block text-[13.5px] font-medium text-[#252B3A]">
                    Proposal Summary <span className="text-[#9B6140]">*</span>
                  </label>
                  <textarea
                    id="partner-proposal"
                    rows={5}
                    value={proposal}
                    onChange={(e) => setProposal(e.target.value)}
                    placeholder="Outline the shared objective, timeline, or how both organizations could collaborate."
                    className={fieldBase}
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer text-[13.5px] text-[#5D5C5A] leading-relaxed">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#252B3A]"
                  />
                  <span>
                    I understand this prototype form validates entries in memory only and does not
                    transmit my details externally.
                  </span>
                </label>

                {error && (
                  <p role="alert" className="text-[12.5px] text-[#9B3B2B]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-7 py-3.5 text-[14px] font-medium text-[#F7F4EE] bg-[#252B3A] hover:bg-[#31384B] disabled:opacity-60 transition-colors rounded-[2px]"
                >
                  {submitting ? 'Validating...' : 'Send Partnership Enquiry (Demo)'}
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <CompanyContactCard />
          </aside>
        </div>
      </section>
    </>
  );
}
