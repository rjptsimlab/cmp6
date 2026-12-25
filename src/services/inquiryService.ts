import { siteConfig } from '../config/siteConfig';
import type {
  BackendContactResponse,
  CareerInterestSubmission,
  ContactSubmission,
  PartnershipSubmission,
} from '../data/types';

/**
 * Contact submission service.
 *
 * submitContactEnquiry() posts to conwy-tech-backend (/api/contact).
 * Career and partnership enquiries remain in-memory demo (no backend
 * endpoint exists for them yet).
 */

const memoryCareerSubmissions: CareerInterestSubmission[] = [];
const memoryPartnershipSubmissions: PartnershipSubmission[] = [];

interface ContactEnquiryInput {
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
}

export async function submitContactEnquiry(
  input: ContactEnquiryInput,
): Promise<ContactSubmission> {
  const endpoint =
    siteConfig.api?.contactEndpoint ?? 'http://localhost:5001/api/contact';
  const websiteSource = siteConfig.api?.websiteSource ?? 'kshetra';

  const brief = [
    input.message.trim(),
    '',
    '— Enquiry details —',
    `Service: ${input.service || '—'}`,
    `Project Type: ${input.projectType || '—'}`,
    `Budget: ${input.budget || 'Prefer to discuss'}`,
    `Timeline: ${input.timeline || 'Flexible'}`,
    `Preferred Contact: ${input.preferredContact}`,
    `City: ${input.city || '—'}`,
    `Industry: ${input.industry || '—'}`,
  ].join('\n');

  const payload = {
    websiteSource,
    name: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone.trim(),
    subject: 'sales',
    message: brief,
    company: input.company.trim(),
    budget: input.budget,
    metadata: {
      service: input.service,
      projectType: input.projectType,
      budget: input.budget,
      timeline: input.timeline,
      preferredContact: input.preferredContact,
      city: input.city,
      industry: input.industry,
      company: input.company.trim(),
      consent: input.consent,
      source: 'contact-form',
      page: window.location.pathname,
      source_url: window.location.href,
      referrer: document.referrer || '',
      site_name: siteConfig.name,
      sent_at: new Date().toISOString(),
    },
    referrer: document.referrer || '',
  };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });

  let body: BackendContactResponse | null = null;
  try {
    body = (await res.json()) as BackendContactResponse;
  } catch {
    // non-JSON response
  }

  const ok = res.ok && body?.success === true;
  if (!ok) {
    const apiMessage =
      body?.message ||
      (res.status === 429
        ? 'Too many submissions from this connection. Please wait a few minutes or email us directly.'
        : `We could not submit your enquiry (${res.status}). Please try again or email ${siteConfig.contact.email}.`);

    const err = new Error(apiMessage) as Error & {
      fieldErrors?: Record<string, string>;
      status?: number;
    };
    err.status = res.status;

    if (body?.errors) {
      const mapped: Record<string, string> = {};
      if (Array.isArray(body.errors)) {
        for (const msg of body.errors) {
          const field = msg.match(
            /^(websiteSource|name|email|phone|message|company)\b/,
          )?.[1];
          if (field === 'name') mapped.fullName = msg;
          else if (field === 'message') mapped.message = msg;
          else if (field === 'phone') mapped.phone = msg;
          else if (field === 'email') mapped.email = msg;
          else if (field === 'company') mapped.company = msg;
        }
      } else {
        Object.assign(mapped, body.errors);
      }
      if (Object.keys(mapped).length > 0) err.fieldErrors = mapped;
    }
    throw err;
  }

  return {
    id: body?.id || `ENQ-${Date.now().toString(36).toUpperCase()}`,
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    company: input.company.trim(),
    city: input.city.trim(),
    industry: input.industry,
    service: input.service,
    projectType: input.projectType,
    budget: input.budget,
    timeline: input.timeline,
    preferredContact: input.preferredContact,
    message: input.message.trim(),
    consent: input.consent,
    submittedAt: new Date().toISOString(),
    mode: 'live-backend',
  };
}

/**
 * Career interest submissions remain in-memory demo — no backend route yet.
 */
export async function submitCareerInterest(
  payload: Omit<CareerInterestSubmission, 'id' | 'submittedAt' | 'mode'>,
): Promise<CareerInterestSubmission> {
  await new Promise((resolve) => window.setTimeout(resolve, 400));
  const record: CareerInterestSubmission = {
    ...payload,
    id: `APP-${Date.now().toString(36).toUpperCase()}`,
    submittedAt: new Date().toISOString(),
    mode: 'demo-memory',
  };
  memoryCareerSubmissions.unshift(record);
  return record;
}

/**
 * Partnership submissions remain in-memory demo.
 */
export async function submitPartnershipEnquiry(
  payload: Omit<PartnershipSubmission, 'id' | 'submittedAt' | 'mode'>,
): Promise<PartnershipSubmission> {
  await new Promise((resolve) => window.setTimeout(resolve, 400));
  const record: PartnershipSubmission = {
    ...payload,
    id: `PTR-${Date.now().toString(36).toUpperCase()}`,
    submittedAt: new Date().toISOString(),
    mode: 'demo-memory',
  };
  memoryPartnershipSubmissions.unshift(record);
  return record;
}

/** Kept for backward compatibility — was `getDemoContactCount`. */
export function getDemoContactCount(): number {
  return 0;
}