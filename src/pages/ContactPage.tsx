import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Info } from 'lucide-react';
import { industries, services } from '../data/contentRepository';
import type { ContactSubmission } from '../data/types';
import { submitContactEnquiry } from '../services/inquiryService';
import { trackEvent } from '../utils/analytics';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { CompanyContactCard } from '../components/CompanyContactCard';
import { UttarPradeshMap } from '../components/UttarPradeshMap';
import { siteConfig } from '../config/siteConfig';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  city: string;
  industry: string;
  service: string;
  projectType: string;
  budget: string;
  timeline: string;
  preferredContact: string;
  message: string;
  consent: boolean;
  honeypot: string;
}

const projectTypes = [
  'New software development',
  'Existing software improvement',
  'Website development',
  'Mobile application',
  'AI integration',
  'Automation',
  'UI/UX design',
  'Technical consultation',
  'Other',
];

type FormErrors = Partial<Record<keyof FormState, string>>;

const PHONE_RE = /^[+\d][\d\s\-()]{6,}$/;

export default function ContactPage() {
  const location = useLocation();
  const passedBrief =
    (location.state as { briefSummary?: string } | null)?.briefSummary ?? '';

  useDocumentMeta({
    title: 'Project Enquiry & Contact',
    description: `Start a structured software, web, mobile, or design enquiry with ${siteConfig.name} in ${siteConfig.origin}.`,
    path: '/contact',
  });

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    city: '',
    industry: '',
    service: '',
    projectType: '',
    budget: '',
    timeline: '',
    preferredContact: 'Email',
    message: passedBrief,
    consent: false,
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmation, setConfirmation] = useState<ContactSubmission | null>(null);

  const validateStep1 = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid business email address.';
    }
    const phone = form.phone.trim();
    if (!phone) {
      next.phone = 'Please enter your phone number.';
    } else if (!PHONE_RE.test(phone)) {
      next.phone = 'Please enter a valid phone number (min 7 digits).';
    }
    return next;
  };

  const validateStep2 = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.service) next.service = 'Please select the service required.';
    if (!form.projectType) next.projectType = 'Please choose a project type.';
    if (!form.message.trim() || form.message.trim().length < 20) {
      next.message =
        'Please share a concise project description (at least 20 characters).';
    }
    return next;
  };

  const goNext = () => {
    trackEvent('form_start', { form: 'enquiry', step });
    if (step === 1) {
      const nextErrors = validateStep1();
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length === 0) setStep(2);
      return;
    }
    if (step === 2) {
      const nextErrors = validateStep2();
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length === 0) setStep(3);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (form.honeypot) return;

    const s1 = validateStep1();
    const s2 = validateStep2();
    const s3: FormErrors = {};
    if (!form.consent) {
      s3.consent = 'Please confirm your consent to submit this enquiry.';
    }
    const merged = { ...s1, ...s2, ...s3 };
    setErrors(merged);
    if (Object.keys(s1).length > 0) {
      setStep(1);
      return;
    }
    if (Object.keys(s2).length > 0) {
      setStep(2);
      return;
    }
    if (Object.keys(s3).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const saved = await submitContactEnquiry({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        company: form.company.trim(),
        city: form.city.trim(),
        industry: form.industry,
        service: form.service,
        projectType: form.projectType,
        budget: form.budget,
        timeline: form.timeline,
        preferredContact: form.preferredContact,
        message: form.message.trim(),
        consent: form.consent,
      });
      trackEvent('form_submit', { form: 'enquiry', service: saved.service });
      setConfirmation(saved);
    } catch (err) {
      const e = err as Error & { fieldErrors?: Record<string, string> };
      if (e.fieldErrors && Object.keys(e.fieldErrors).length > 0) {
        setErrors(e.fieldErrors as FormErrors);
        if (e.fieldErrors.fullName || e.fieldErrors.email || e.fieldErrors.phone) {
          setStep(1);
        } else if (
          e.fieldErrors.service ||
          e.fieldErrors.projectType ||
          e.fieldErrors.message
        ) {
          setStep(2);
        }
      }
      setSubmitError(
        e.message ||
          'Something interrupted submission. Please review your details and try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const fieldBase =
    'w-full bg-[#FFFFFF] border border-[#D9CBB9] px-4 py-3 text-[15px] text-[#202124] placeholder:text-[#6E6B66]/70 focus:outline-none focus:border-[#252B3A] transition-colors rounded-[2px]';

  const stepLabels = [
    { num: 1, title: 'About You' },
    { num: 2, title: 'About the Project' },
    { num: 3, title: 'Review & Submit' },
  ] as const;

  return (
    <>
      <PageHeader
        kicker="Project Enquiry"
        title="Let's Start With a Structured Conversation."
        description="Share who you are and what you are planning to build. Prefer preparing a detailed outline first? Use our optional Project Brief builder."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="bg-[#FFFFFF] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-start gap-3 p-4 bg-[#F7F4EE] border border-[#E9E5DE] text-[13.5px] leading-relaxed text-[#5D5C5A]">
              <Info className="w-4 h-4 text-[#9B6140] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <span className="font-semibold text-[#252B3A]">Confidential:</span> Your details
                are sent to {siteConfig.name} and stored securely. A member of our team will
                respond within one business day. We never share your information with third
                parties.
              </p>
            </div>

            {confirmation ? (
              <div
                className="p-8 md:p-10 bg-[#F7F4EE] border border-[#E9E5DE] space-y-5"
                role="status"
                aria-live="polite"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 bg-[#252B3A] text-[#F7F4EE] rounded-[2px]">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-[24px] font-medium text-[#252B3A]">
                  Enquiry Received
                </h2>
                <p className="text-[15px] leading-[1.7] text-[#5D5C5A]">
                  Thank you,{' '}
                  <span className="text-[#252B3A] font-medium">
                    {confirmation.fullName}
                  </span>
                  . Your project enquiry regarding{' '}
                  <span className="text-[#252B3A] font-medium">
                    {confirmation.service}
                  </span>{' '}
                  ({confirmation.projectType}) has been recorded with reference{' '}
                  <span className="font-medium text-[#252B3A] tabular-nums">
                    {confirmation.id}
                  </span>
                  . Our team will respond within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setStep(1);
                    setForm({
                      fullName: '',
                      email: '',
                      phone: '',
                      company: '',
                      city: '',
                      industry: '',
                      service: '',
                      projectType: '',
                      budget: '',
                      timeline: '',
                      preferredContact: 'Email',
                      message: '',
                      consent: false,
                      honeypot: '',
                    });
                  }}
                  className="px-5 py-2.5 text-[13.5px] font-medium text-[#252B3A] border border-[#252B3A] hover:bg-[#252B3A] hover:text-[#F7F4EE] transition-colors rounded-[2px]"
                >
                  Start Another Enquiry
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                <div
                  className="grid grid-cols-3 border-b border-[#E9E5DE]"
                  aria-label="Enquiry steps"
                >
                  {stepLabels.map((item) => {
                    const active = step === item.num;
                    const done = step > item.num;
                    return (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => {
                          if (item.num < step) setStep(item.num);
                        }}
                        className={`pb-4 text-left border-b-2 transition-colors ${
                          active
                            ? 'border-[#252B3A] text-[#252B3A]'
                            : done
                            ? 'border-[#B87955] text-[#9B6140]'
                            : 'border-transparent text-[#6E6B66]'
                        }`}
                      >
                        <span className="block text-[11.5px] tabular-nums font-medium">
                          Step 0{item.num}
                        </span>
                        <span className="block text-[13.5px] sm:text-[14px] font-medium mt-0.5 truncate">
                          {item.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="website-field">Leave blank</label>
                    <input
                      id="website-field"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.honeypot}
                      onChange={(e) =>
                        setForm({ ...form, honeypot: e.target.value })
                      }
                    />
                  </div>

                  {step === 1 && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label
                            htmlFor="fullName"
                            className="block text-[13.5px] font-medium text-[#252B3A]"
                          >
                            Full Name <span className="text-[#9B6140]">*</span>
                          </label>
                          <input
                            id="fullName"
                            type="text"
                            value={form.fullName}
                            onChange={(e) =>
                              setForm({ ...form, fullName: e.target.value })
                            }
                            className={fieldBase}
                            placeholder="Your full name"
                            aria-invalid={Boolean(errors.fullName)}
                          />
                          {errors.fullName && (
                            <p role="alert" className="text-[12.5px] text-[#9B3B2B]">
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <label
                            htmlFor="email"
                            className="block text-[13.5px] font-medium text-[#252B3A]"
                          >
                            Business Email <span className="text-[#9B6140]">*</span>
                          </label>
                          <input
                            id="email"
                            type="email"
                            value={form.email}
                            onChange={(e) =>
                              setForm({ ...form, email: e.target.value })
                            }
                            className={fieldBase}
                            placeholder="name@company.com"
                            aria-invalid={Boolean(errors.email)}
                          />
                          {errors.email && (
                            <p role="alert" className="text-[12.5px] text-[#9B3B2B]">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label
                            htmlFor="phone"
                            className="block text-[13.5px] font-medium text-[#252B3A]"
                          >
                            Phone Number <span className="text-[#9B6140]">*</span>
                          </label>
                          <input
                            id="phone"
                            type="tel"
                            autoComplete="tel"
                            value={form.phone}
                            onChange={(e) =>
                              setForm({ ...form, phone: e.target.value })
                            }
                            className={fieldBase}
                            placeholder="+91"
                            aria-invalid={Boolean(errors.phone)}
                          />
                          {errors.phone && (
                            <p role="alert" className="text-[12.5px] text-[#9B3B2B]">
                              {errors.phone}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <label
                            htmlFor="company"
                            className="block text-[13.5px] font-medium text-[#252B3A]"
                          >
                            Company / Organization
                          </label>
                          <input
                            id="company"
                            type="text"
                            value={form.company}
                            onChange={(e) =>
                              setForm({ ...form, company: e.target.value })
                            }
                            className={fieldBase}
                            placeholder="Organization name"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label
                            htmlFor="city"
                            className="block text-[13.5px] font-medium text-[#252B3A]"
                          >
                            City
                          </label>
                          <input
                            id="city"
                            type="text"
                            value={form.city}
                            onChange={(e) =>
                              setForm({ ...form, city: e.target.value })
                            }
                            className={fieldBase}
                            placeholder="e.g. Lucknow, Noida, Bengaluru"
                          />
                        </div>

                        <div className="space-y-2">
                          <label
                            htmlFor="industry"
                            className="block text-[13.5px] font-medium text-[#252B3A]"
                          >
                            Industry
                          </label>
                          <select
                            id="industry"
                            value={form.industry}
                            onChange={(e) =>
                              setForm({ ...form, industry: e.target.value })
                            }
                            className={fieldBase}
                          >
                            <option value="">Select industry (optional)</option>
                            {industries.map((ind) => (
                              <option key={ind.id} value={ind.name}>
                                {ind.name}
                              </option>
                            ))}
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={goNext}
                          className="inline-flex items-center gap-2 px-7 py-3.5 text-[14px] font-medium text-[#F7F4EE] bg-[#252B3A] hover:bg-[#31384B] transition-colors rounded-[2px]"
                        >
                          <span>Continue to Project Details</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label
                            htmlFor="service"
                            className="block text-[13.5px] font-medium text-[#252B3A]"
                          >
                            Required Service <span className="text-[#9B6140]">*</span>
                          </label>
                          <select
                            id="service"
                            value={form.service}
                            onChange={(e) =>
                              setForm({ ...form, service: e.target.value })
                            }
                            className={fieldBase}
                            aria-invalid={Boolean(errors.service)}
                          >
                            <option value="">Select a service</option>
                            {services.map((s) => (
                              <option key={s.slug} value={s.title}>
                                {s.title}
                              </option>
                            ))}
                            <option value="General Enquiry">General Enquiry</option>
                          </select>
                          {errors.service && (
                            <p role="alert" className="text-[12.5px] text-[#9B3B2B]">
                              {errors.service}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <label
                            htmlFor="projectType"
                            className="block text-[13.5px] font-medium text-[#252B3A]"
                          >
                            Project Type <span className="text-[#9B6140]">*</span>
                          </label>
                          <select
                            id="projectType"
                            value={form.projectType}
                            onChange={(e) =>
                              setForm({ ...form, projectType: e.target.value })
                            }
                            className={fieldBase}
                            aria-invalid={Boolean(errors.projectType)}
                          >
                            <option value="">Select project type</option>
                            {projectTypes.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                          {errors.projectType && (
                            <p role="alert" className="text-[12.5px] text-[#9B3B2B]">
                              {errors.projectType}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div className="space-y-2">
                          <label
                            htmlFor="budget"
                            className="block text-[13.5px] font-medium text-[#252B3A]"
                          >
                            Estimated Budget
                          </label>
                          <select
                            id="budget"
                            value={form.budget}
                            onChange={(e) =>
                              setForm({ ...form, budget: e.target.value })
                            }
                            className={fieldBase}
                          >
                            <option value="">Prefer to discuss</option>
                            <option value="Under ₹2 Lakh">Under ₹2 Lakh</option>
                            <option value="₹2 Lakh – ₹5 Lakh">
                              ₹2 Lakh – ₹5 Lakh
                            </option>
                            <option value="₹5 Lakh – ₹15 Lakh">
                              ₹5 Lakh – ₹15 Lakh
                            </option>
                            <option value="Above ₹15 Lakh">Above ₹15 Lakh</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label
                            htmlFor="timeline"
                            className="block text-[13.5px] font-medium text-[#252B3A]"
                          >
                            Expected Timeline
                          </label>
                          <select
                            id="timeline"
                            value={form.timeline}
                            onChange={(e) =>
                              setForm({ ...form, timeline: e.target.value })
                            }
                            className={fieldBase}
                          >
                            <option value="">Flexible</option>
                            <option value="Within 1–2 months">
                              Within 1–2 months
                            </option>
                            <option value="3–4 months">3–4 months</option>
                            <option value="6+ months">6+ months</option>
                            <option value="Exploratory">Exploratory</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label
                            htmlFor="preferredContact"
                            className="block text-[13.5px] font-medium text-[#252B3A]"
                          >
                            Preferred Contact
                          </label>
                          <select
                            id="preferredContact"
                            value={form.preferredContact}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                preferredContact: e.target.value,
                              })
                            }
                            className={fieldBase}
                          >
                            <option value="Email">Email</option>
                            <option value="Phone">Phone Call</option>
                            <option value="Video Call">Scheduled Video Call</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="message"
                          className="block text-[13.5px] font-medium text-[#252B3A]"
                        >
                          Project Description <span className="text-[#9B6140]">*</span>
                        </label>
                        <textarea
                          id="message"
                          rows={6}
                          value={form.message}
                          onChange={(e) =>
                            setForm({ ...form, message: e.target.value })
                          }
                          className={`${fieldBase} resize-y`}
                          placeholder="Outline what you want to build, the main users, and the problem you want solved."
                          aria-invalid={Boolean(errors.message)}
                        />
                        {errors.message && (
                          <p role="alert" className="text-[12.5px] text-[#9B3B2B]">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <div className="pt-2 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-[#252B3A] border border-[#D9CBB9] hover:border-[#252B3A] transition-colors rounded-[2px]"
                        >
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          <span>Back</span>
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          className="inline-flex items-center gap-2 px-7 py-3.5 text-[14px] font-medium text-[#F7F4EE] bg-[#252B3A] hover:bg-[#31384B] transition-colors rounded-[2px]"
                        >
                          <span>Review Enquiry</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6">
                      <div className="bg-[#F7F4EE] border border-[#E9E5DE] p-6 md:p-7 space-y-5 text-[14.5px]">
                        <h3 className="text-[17px] font-medium text-[#252B3A]">
                          Enquiry Summary
                        </h3>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <dt className="text-[12px] text-[#6E6B66]">Name</dt>
                            <dd className="text-[#252B3A] font-medium">
                              {form.fullName}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[12px] text-[#6E6B66]">Email</dt>
                            <dd className="text-[#252B3A]">{form.email}</dd>
                          </div>
                          <div>
                            <dt className="text-[12px] text-[#6E6B66]">Phone</dt>
                            <dd className="text-[#252B3A]">{form.phone}</dd>
                          </div>
                          <div>
                            <dt className="text-[12px] text-[#6E6B66]">
                              Organization &amp; City
                            </dt>
                            <dd className="text-[#252B3A]">
                              {[form.company, form.city]
                                .filter(Boolean)
                                .join(', ') || 'Not specified'}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[12px] text-[#6E6B66]">
                              Preferred Contact
                            </dt>
                            <dd className="text-[#252B3A]">
                              {form.preferredContact}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[12px] text-[#6E6B66]">Service</dt>
                            <dd className="text-[#252B3A] font-medium">
                              {form.service}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[12px] text-[#6E6B66]">
                              Project Type
                            </dt>
                            <dd className="text-[#252B3A]">{form.projectType}</dd>
                          </div>
                          <div>
                            <dt className="text-[12px] text-[#6E6B66]">
                              Budget / Timeline
                            </dt>
                            <dd className="text-[#252B3A]">
                              {form.budget || 'Prefer to discuss'} ·{' '}
                              {form.timeline || 'Flexible'}
                            </dd>
                          </div>
                        </dl>
                        <div className="pt-4 border-t border-[#E9E5DE]">
                          <dt className="text-[12px] text-[#6E6B66] mb-1">
                            Project Description
                          </dt>
                          <dd className="text-[#5D5C5A] whitespace-pre-wrap leading-relaxed">
                            {form.message}
                          </dd>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="flex items-start gap-3 cursor-pointer text-[13.5px] text-[#5D5C5A] leading-relaxed">
                          <input
                            type="checkbox"
                            checked={form.consent}
                            onChange={(e) =>
                              setForm({ ...form, consent: e.target.checked })
                            }
                            className="mt-1 h-4 w-4 accent-[#252B3A]"
                          />
                          <span>
                            I confirm that these details may be processed to
                            respond to this enquiry. See our{' '}
                            <Link
                              to="/privacy"
                              className="text-[#252B3A] underline underline-offset-2"
                            >
                              Privacy Policy
                            </Link>
                            .
                          </span>
                        </label>
                        {errors.consent && (
                          <p role="alert" className="text-[12.5px] text-[#9B3B2B]">
                            {errors.consent}
                          </p>
                        )}
                      </div>

                      {submitError && (
                        <p role="alert" className="text-[13px] text-[#9B3B2B]">
                          {submitError}
                        </p>
                      )}

                      <div className="pt-2 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-[#252B3A] border border-[#D9CBB9] hover:border-[#252B3A] transition-colors rounded-[2px]"
                        >
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          <span>Edit Details</span>
                        </button>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex items-center justify-center px-8 py-3.5 text-[14px] font-medium text-[#F7F4EE] bg-[#252B3A] hover:bg-[#31384B] disabled:opacity-60 transition-colors rounded-[2px]"
                        >
                          {submitting ? 'Submitting...' : 'Submit Enquiry'}
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-8">
            <div className="bg-[#F7F4EE] border border-[#E9E5DE] p-7 md:p-8 space-y-5">
              <div className="space-y-1">
                <p className="text-[12.5px] text-[#9B6140] font-medium">
                  Optional Preparation
                </p>
                <h2 className="text-[20px] font-medium text-[#252B3A]">
                  Project Requirements Brief
                </h2>
              </div>
              <p className="text-[14.5px] leading-[1.65] text-[#5D5C5A]">
                Want to organize objectives, target users, integrations, and
                constraints before reaching out? Generate a printable PDF brief
                in minutes.
              </p>
              <Link
                to="/project-brief"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium text-[#252B3A] border border-[#252B3A] hover:bg-[#252B3A] hover:text-[#F7F4EE] transition-colors rounded-[2px]"
              >
                <span>Open Brief Generator</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <CompanyContactCard />

            <div className="bg-[#F7F4EE] border border-[#E9E5DE] p-6">
              <UttarPradeshMap tone="light" />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}