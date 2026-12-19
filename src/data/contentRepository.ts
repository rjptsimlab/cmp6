import servicesData from './services.json';
import solutionsData from './solutions.json';
import industriesData from './industries.json';
import projectsData from './projects.json';
import articlesData from './articles.json';
import faqsData from './faqs.json';
import careersData from './careers.json';
import type {
  ArticleItem,
  CareerRole,
  FaqEntry,
  IndustryItem,
  KnowledgeCategory,
  ProjectItem,
  ServiceItem,
  SolutionItem,
} from './types';

export const knowledgeCategories: KnowledgeCategory[] = [
  'Software Engineering',
  'Artificial Intelligence',
  'Web Development',
  'Mobile Development',
  'Product Design',
  'Business Automation',
  'Cloud Infrastructure',
  'Technology Research',
  'Creative Coding',
];

export const services: ServiceItem[] = servicesData;
export const solutions: SolutionItem[] = solutionsData;
export const industries: IndustryItem[] = industriesData;
export const projects: ProjectItem[] = projectsData as ProjectItem[];

/**
 * CMS-ready articles repository: filter strictly to published items.
 * Replace this static JSON import with an async CMS API call when ready.
 */
export const articles: ArticleItem[] = (articlesData as ArticleItem[]).filter(
  (article) => article.status === 'published',
);

export const faqs: FaqEntry[] = faqsData as FaqEntry[];
export const careersConfig = {
  headline: careersData.headline,
  intro: careersData.intro,
  departments: careersData.departments,
  openRoles: careersData.openRoles as CareerRole[],
};

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((item) => item.slug === slug);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((item) => item.slug === slug);
}

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return articles.find((item) => item.slug === slug);
}

export function getRoleBySlug(slug: string): CareerRole | undefined {
  return careersConfig.openRoles.find((role) => role.slug === slug);
}
