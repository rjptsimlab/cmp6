import type {
  CareerInterestSubmission,
  ContactSubmission,
  PartnershipSubmission,
} from '../data/types';

/**
 * Privacy-safe demo submission service.
 * Personal details, proposals, and resume filenames are kept strictly in
 * temporary in-memory arrays—never persisted to localStorage or transmitted
 * externally until a real backend API and email service are connected.
 */

const memoryContactSubmissions: ContactSubmission[] = [];
const memoryCareerSubmissions: CareerInterestSubmission[] = [];
const memoryPartnershipSubmissions: PartnershipSubmission[] = [];

export async function submitContactEnquiry(
  payload: Omit<ContactSubmission, 'id' | 'submittedAt' | 'mode'>,
): Promise<ContactSubmission> {
  await new Promise((resolve) => window.setTimeout(resolve, 400));

  const record: ContactSubmission = {
    ...payload,
    id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
    submittedAt: new Date().toISOString(),
    mode: 'demo-memory',
  };

  memoryContactSubmissions.unshift(record);
  return record;
}

export function getDemoContactCount(): number {
  return memoryContactSubmissions.length;
}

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
