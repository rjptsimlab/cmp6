export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  tagline: string;
  capabilities: string[];
  meaning: string;
  problemsAddressed: string[];
  whoNeedsThis: string[];
  whatWeBuild: string[];
  applications: string[];
  approachSteps: { phase: string; detail: string }[];
  projectLifecycle: string[];
  clientInvolvement: string;
  maintenanceSupport: string;
  techOptions: string[];
  relatedSlugs: string[];
  faqs: ServiceFaq[];
}

export interface SolutionItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  challenges: string;
  useCases: string[];
  idealFor: string;
  relatedServiceSlug: string;
}

export interface IndustryItem {
  id: string;
  index: string;
  name: string;
  summary: string;
  challenges: string[];
  possibleSolutions: string[];
  usefulFeatures: string[];
  potentialWorkflows: string[];
  relevantTechnology: string[];
  relatedServices: { label: string; slug: string }[];
}

export type ProjectClassification =
  | 'Concept Project'
  | 'Demonstration Project'
  | 'Internal Product'
  | 'Work in Progress'
  | 'Completed Project';

export interface ProjectItem {
  slug: string;
  index: string;
  name: string;
  label: ProjectClassification;
  industry: string;
  type: string;
  shortDescription: string;
  overview: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  problemStatement: string;
  developmentConsiderations: string[];
  proposedArchitecture: string[];
  keyCapabilities: string[];
  outcomeNote: string;
}

export type KnowledgeCategory =
  | 'Software Engineering'
  | 'Artificial Intelligence'
  | 'Web Development'
  | 'Mobile Development'
  | 'Product Design'
  | 'Business Automation'
  | 'Cloud Infrastructure'
  | 'Technology Research'
  | 'Creative Coding';

export type ArticleDiagramId =
  | 'web-request-flow'
  | 'api-gateway-flow'
  | 'ai-workflow-pipeline'
  | 'sql-vs-nosql'
  | 'cloud-topology'
  | 'prototype-to-production';

export interface ArticleCodeExample {
  label: string;
  language: string;
  code: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  codeExample?: ArticleCodeExample;
  diagramId?: ArticleDiagramId;
}

export interface ArticleReference {
  title: string;
  source: string;
  url: string;
}

export interface ArticleItem {
  slug: string;
  title: string;
  subtitle: string;
  category: KnowledgeCategory;
  topics: KnowledgeCategory[];
  author: string;
  publishedDate: string;
  readingTime: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  introduction: string;
  sections: ArticleSection[];
  keyTakeaways: string[];
  references: ArticleReference[];
  relatedSlugs: string[];
  status: 'published' | 'draft';
}

export interface FaqEntry {
  category: 'General' | 'Development' | 'Commercial' | 'Technical';
  question: string;
  answer: string;
}

export interface CareerRole {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
  qualifications: string[];
}

export interface ContactSubmission {
  id: string;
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
  submittedAt: string;
  mode: 'demo-memory' | 'live-backend';
}

export interface CareerInterestSubmission {
  id: string;
  fullName: string;
  email: string;
  area: string;
  portfolioUrl: string;
  linkedinUrl: string;
  resumeFileName: string;
  note: string;
  consent: boolean;
  roleSlug?: string;
  submittedAt: string;
  mode: 'demo-memory' | 'live-backend';
}

export interface PartnershipSubmission {
  id: string;
  organization: string;
  email: string;
  location: string;
  partnershipType: string;
  proposal: string;
  consent: boolean;
  submittedAt: string;
  mode: 'demo-memory' | 'live-backend';
}

/** Response from conwy-tech-backend POST /api/contact */
export interface BackendContactResponse {
  success?: boolean;
  message?: string;
  id?: string;
  errors?: string[] | Record<string, string>;
}