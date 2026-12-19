import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Info, Upload } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { careersConfig, getRoleBySlug } from '../data/contentRepository';
import { submitCareerInterest } from '../services/inquiryService';
import type { CareerInterestSubmission } from '../data/types';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { CompanyContactCard } from '../components/CompanyContactCard';
import { Reveal } from '../animations/Reveal';

const ALLOWED_RESUME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const MAX_RESUME_BYTES = 5 * 1024 * 1024;

export default function CareersPage() {
  const { slug } = useParams();
  const activeRole = slug ? getRoleBySlug(slug) : undefined;

  useDocumentMeta({
    title: activeRole ? `${activeRole.title} — Careers` : 'Careers',
    description:
      'Careers, company culture, working principles, and application process at Kshetra Systems. No invented vacancies listed.',
    path: slug ? `/careers/${slug}` : '/careers',
  });

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [area, setArea] = useState(activeRole?.department ?? careersConfig.departments[0]);
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [resumeFileName, setResumeFileName] = useState('');
  const [resumeError, setResumeError] = useState('');
  const [note, setNote] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<CareerInterestSubmission | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setResumeError('');
    if (!file) {
      setResumeFileName('');
      return;
    }
    if (!ALLOWED_RESUME_TYPES.includes(file.type) && !/\.(pdf|doc|docx)$/i.test(file.name)) {
      setResumeError('Please select a PDF, DOC, or DOCX file.');
      setResumeFileName('');
      return;
    }
    if (file.size === 0) {
      setResumeError('The selected file appears to be empty.');
      setResumeFileName('');
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      setResumeError('File size must be 5 MB or smaller.');
      setResumeFileName('');
      return;
    }
    setResumeFileName(file.name);
  };

  const isSafeWebUrl = (value: string) => {
    if (!value.trim()) return true;
    try {
      const parsed = new URL(value.trim());
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (
      !fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      note.trim().length < 15
    ) {
      setError('Please include your name, a valid email address, and a brief introduction.');
      return;
    }
    if (!isSafeWebUrl(portfolioUrl) || !isSafeWebUrl(linkedinUrl)) {
      setError('Portfolio and LinkedIn links must start with https:// or http://.');
      return;
    }
    if (!consent) {
      setError('Please confirm your consent for this prototype review submission.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const record = await submitCareerInterest({
        fullName: fullName.trim(),
        email: email.trim(),
        area,
        portfolioUrl: portfolioUrl.trim(),
        linkedinUrl: linkedinUrl.trim(),
        resumeFileName,
        note: note.trim(),
        consent,
        roleSlug: activeRole?.slug,
      });
      setSubmitted(record);
      setFullName('');
      setEmail('');
      setPortfolioUrl('');
      setLinkedinUrl('');
      setResumeFileName('');
      setNote('');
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
        kicker="Careers"
        title={activeRole ? activeRole.title : careersConfig.headline}
        description={activeRole ? activeRole.summary : careersConfig.intro}
        breadcrumb={
          activeRole
            ? [{ label: 'Home', to: '/' }, { label: 'Careers', to: '/careers' }, { label: activeRole.title }]
            : [{ label: 'Home', to: '/' }, { label: 'Careers' }]
        }
      />

      {/* Working Principles */}
      <section className="bg-[#F7F4EE] border-b border-[#E9E5DE] py-16 md:py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <p className="text-[13px] font-medium text-[#9B6140]">Culture &amp; Working Principles</p>
              <h2 className="text-[clamp(1.65rem,2.5vw,2.2rem)] font-medium text-[#252B3A]">
                How We Expect to Work Together.
              </h2>
            </div>
            <Link
              to="/about"
              className="nav-underline text-[14px] font-medium text-[#252B3A] hover:text-[#9B6140] whitespace-nowrap shrink-0"
            >
              Full Company Culture
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.workingPrinciples.map((item) => (
              <div
                key={item.title}
                className="bg-[#FFFFFF] border border-[#E9E5DE] p-6 space-y-2"
              >
                <h3 className="text-[16px] font-semibold text-[#252B3A]">{item.title}</h3>
                <p className="text-[14px] leading-[1.6] text-[#5D5C5A]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Openings & Role View + Application Form */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#E9E5DE]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-6 space-y-10">
            {slug && !activeRole ? (
              <Reveal className="p-8 bg-[#F7F4EE] border border-[#E9E5DE] space-y-4">
                <h2 className="text-[22px] font-medium text-[#252B3A]">Listing Not Available</h2>
                <p className="text-[15px] leading-[1.68] text-[#5D5C5A]">
                  This role URL does not match an active opening right now.
                </p>
                <Link
                  to="/careers"
                  className="inline-block text-[14px] font-medium text-[#9B6140] underline underline-offset-4"
                >
                  Return to Careers
                </Link>
              </Reveal>
            ) : activeRole ? (
              <Reveal className="space-y-7">
                <p className="text-[13.5px] text-[#6E6B66]">
                  {activeRole.department} · {activeRole.location} · {activeRole.type}
                </p>
                <div className="space-y-2.5">
                  <h2 className="text-[20px] font-medium text-[#252B3A]">Role Description</h2>
                  <p className="text-[15px] leading-[1.7] text-[#5D5C5A]">{activeRole.summary}</p>
                </div>
                <div className="space-y-2.5">
                  <h2 className="text-[20px] font-medium text-[#252B3A]">Responsibilities</h2>
                  <ul className="space-y-2 text-[15px] text-[#5D5C5A]">
                    {activeRole.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2.5">
                  <h2 className="text-[20px] font-medium text-[#252B3A]">Core Skills</h2>
                  <p className="text-[15px] text-[#5D5C5A]">{activeRole.skills.join(' · ')}</p>
                </div>
                <div className="space-y-2.5">
                  <h2 className="text-[20px] font-medium text-[#252B3A]">Qualifications</h2>
                  <ul className="space-y-2 text-[15px] text-[#5D5C5A]">
                    {activeRole.qualifications.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ) : (
              <Reveal className="space-y-8">
                <div className="p-8 bg-[#F7F4EE] border border-[#E9E5DE] space-y-4">
                  <p className="text-[13px] font-medium text-[#9B6140]">Current Openings</p>
                  <h2 className="text-[21px] font-medium leading-snug text-[#252B3A]">
                    We are not currently listing open positions. However, we welcome you to share
                    your professional profile for future opportunities.
                  </h2>
                  <p className="text-[14px] leading-relaxed text-[#6E6B66]">
                    When roles open, each listing publishes clear responsibilities, core skills, and
                    location expectations directly inside this section.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[14px] font-semibold text-[#252B3A]">
                    Areas of Opportunity
                  </h3>
                  <ul className="divide-y divide-[#E9E5DE] border-t border-b border-[#E9E5DE]">
                    {careersConfig.departments.map((dept) => (
                      <li key={dept} className="py-3.5 text-[15px] text-[#5D5C5A]">
                        {dept}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            <CompanyContactCard compact showContactLink />
          </div>

          {/* Application Form */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <h2 className="text-[24px] font-medium text-[#252B3A]">
                {activeRole ? `Apply for ${activeRole.title}` : 'Share Your Profile'}
              </h2>
              <p className="text-[15px] text-[#5D5C5A] leading-relaxed">
                Introduce your experience and share relevant links for future openings.
              </p>
            </div>

            <div className="flex items-start gap-3 p-4 bg-[#F7F4EE] border border-[#E9E5DE] text-[13px] text-[#5D5C5A]">
              <Info className="w-4 h-4 text-[#9B6140] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Demo mode: form details and selected resume filenames are validated in memory only.
                No file is uploaded to a server or saved in <code>localStorage</code>.
              </p>
            </div>

            {submitted ? (
              <div
                className="p-8 bg-[#F7F4EE] border border-[#E9E5DE] space-y-4"
                role="status"
                aria-live="polite"
              >
                <div className="inline-flex items-center justify-center w-9 h-9 bg-[#252B3A] text-[#F7F4EE] rounded-[2px]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-[20px] font-medium text-[#252B3A]">
                  Profile Validated (Demo Confirmation)
                </h3>
                <p className="text-[14.5px] text-[#5D5C5A] leading-relaxed">
                  Thank you, {submitted.fullName}. Reference{' '}
                  <span className="tabular-nums font-medium text-[#252B3A]">{submitted.id}</span>{' '}
                  was processed in temporary demo memory.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="px-5 py-2.5 text-[13px] font-medium text-[#252B3A] border border-[#252B3A] rounded-[2px]"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="career-hp">Leave blank</label>
                  <input
                    id="career-hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="career-name" className="block text-[13.5px] font-medium text-[#252B3A]">
                      Full Name <span className="text-[#9B6140]">*</span>
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={fieldBase}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="career-email" className="block text-[13.5px] font-medium text-[#252B3A]">
                      Email <span className="text-[#9B6140]">*</span>
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={fieldBase}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="career-area" className="block text-[13.5px] font-medium text-[#252B3A]">
                    Area of Craft
                  </label>
                  <select
                    id="career-area"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className={fieldBase}
                  >
                    {careersConfig.departments.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="career-portfolio" className="block text-[13.5px] font-medium text-[#252B3A]">
                      Portfolio / GitHub URL
                    </label>
                    <input
                      id="career-portfolio"
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://"
                      className={fieldBase}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="career-linkedin" className="block text-[13.5px] font-medium text-[#252B3A]">
                      LinkedIn Profile URL
                    </label>
                    <input
                      id="career-linkedin"
                      type="url"
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      placeholder="https://linkedin.com/in/"
                      className={fieldBase}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="career-resume" className="block text-[13.5px] font-medium text-[#252B3A]">
                    Resume <span className="text-[#6E6B66] font-normal">(PDF/DOC/DOCX, max 5 MB — validated locally)</span>
                  </label>
                  <label
                    htmlFor="career-resume"
                    className="flex items-center gap-3 px-4 py-3 border border-dashed border-[#D9CBB9] bg-[#F7F4EE] hover:border-[#252B3A] focus-within:outline focus-within:outline-2 focus-within:outline-[#B87955] cursor-pointer transition-colors text-[14px] text-[#5D5C5A] rounded-[2px]"
                  >
                    <Upload className="w-4 h-4 text-[#9B6140] shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {resumeFileName || 'Choose a resume file (optional)'}
                    </span>
                    <input
                      id="career-resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                  {resumeError && (
                    <p role="alert" className="text-[12.5px] text-[#9B3B2B]">
                      {resumeError}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="career-note" className="block text-[13.5px] font-medium text-[#252B3A]">
                    Short Introduction <span className="text-[#9B6140]">*</span>
                  </label>
                  <textarea
                    id="career-note"
                    rows={4}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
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
                  {submitting ? 'Validating...' : 'Share Profile (Demo)'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 4-Step Application Process */}
      <section className="bg-[#F7F4EE] py-16 md:py-20 border-b border-[#E9E5DE]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 space-y-10">
          <div className="space-y-2 max-w-xl">
            <p className="text-[13px] font-medium text-[#9B6140]">Application Process</p>
            <h2 className="text-[clamp(1.65rem,2.5vw,2.2rem)] font-medium text-[#252B3A]">
              Four Clear Steps When Roles Open.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E9E5DE]">
            {siteConfig.applicationProcess.map((step) => (
              <div
                key={step.index}
                className="p-7 border-r border-b border-[#E9E5DE] bg-[#FFFFFF] space-y-3"
              >
                <span className="text-[12.5px] font-medium text-[#9B6140] tabular-nums">
                  {step.index}
                </span>
                <h3 className="text-[18px] font-medium text-[#252B3A]">{step.title}</h3>
                <p className="text-[14px] leading-[1.65] text-[#5D5C5A]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct pointer to dedicated Partnerships page */}
      <section className="bg-[#FFFFFF] py-14">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-[13px] font-medium text-[#9B6140]">Institutional &amp; Business Ties</p>
            <h2 className="text-[22px] font-medium text-[#252B3A]">
              Looking to collaborate as an organization or academic team?
            </h2>
          </div>
          <Link
            to="/partnerships"
            className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium bg-[#252B3A] text-[#F7F4EE] hover:bg-[#31384B] transition-colors rounded-[2px] whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>Explore Partnerships</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
