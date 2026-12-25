export const siteConfig = {
  /**
   * Editable brand & business configuration.
   * Replace placeholder business identifiers before public launch.
   */
  name: 'Kshetra Systems',
  legalName: 'Kshetra Systems (Legal Entity Name — Editable Placeholder)',
  shortName: 'Kshetra',
  tagline: 'Built with purpose. Designed for progress.',
  origin: 'Uttar Pradesh, India',
  cityRegion: 'Lucknow, Uttar Pradesh',
  description:
    'A software development and technology solutions company originating from Uttar Pradesh, India, building practical digital products and reliable systems.',
  footerStatement:
    'Rooted in Uttar Pradesh, we believe meaningful technology can be created anywhere and serve people everywhere.',
  demoMode: false,
  contact: {
    email: 'hello@kshetrasystems.com',
    phone: '+91 522 400 0000',
    grievanceEmail: 'grievance@kshetrasystems.com',
    addressNote:
      'Operating from Lucknow, Uttar Pradesh, India. A verified public office address will be published here once confirmed; walk-in visits are by prior appointment only.',
    regionLine: 'Lucknow, Uttar Pradesh, India',
    hours: 'Monday – Friday, 9:30 AM – 6:30 PM IST',
    registrationPlaceholder: 'Pending confirmation — editable in site configuration',
    note: 'Contact details, email addresses, and registration fields shown here are editable placeholders configured for prototype review.',
  },
  /** Contact API — conwy-tech-backend. Override with VITE_CONTACT_FORM_ENDPOINT. */
  api: {
    contactEndpoint:
      (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() ||
      'http://localhost:5001/api/contact',
    websiteSource:
      (import.meta.env.VITE_WEBSITE_SOURCE as string | undefined)?.trim() ||
      'kshetra',
  },
  social: [
    { label: 'LinkedIn', href: '/contact', editable: true },
    { label: 'Instagram', href: '/contact', editable: true },
    { label: 'YouTube', href: '/contact', editable: true },
    { label: 'GitHub', href: '/contact', editable: true },
  ],
  media: {
    heroArchitecture: '/src/assets/images/hero_awadh_architecture_1797667990765.webp',
    introWorkspace: '/src/assets/images/intro_studio_workspace_1797667992967.webp',
    originCourtyard: '/src/assets/images/origin_up_courtyard_1797667994384.webp',
    workEducation: '/src/assets/images/work_concept_education_1797667993270.webp',
    workHealthcare: '/src/assets/images/work_concept_healthcare_1797667995714.webp',
    workOperations: '/src/assets/images/work_concept_operations_1797667995826.webp',
  },
  /** Desktop top navigation remains concise, single-line, and clean */
  headerNav: [
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Solutions', to: '/solutions' },
    { label: 'Work', to: '/work' },
    { label: 'Insights', to: '/insights' },
  ],
  /** Mobile drawer includes all primary and supporting sections */
  mobileNav: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Solutions', to: '/solutions' },
    { label: 'Industries', to: '/industries' },
    { label: 'Work', to: '/work' },
    { label: 'Insights', to: '/insights' },
    { label: 'Our Approach', to: '/approach' },
    { label: 'Project Brief', to: '/project-brief' },
    { label: 'Careers', to: '/careers' },
    { label: 'Partnerships', to: '/partnerships' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Contact', to: '/contact' },
  ],
  principles: [
    {
      index: '01',
      title: 'Clarity',
      description:
        'Understand the real problem before sketching an interface or choosing a stack. Clear thinking prevents unnecessary complexity.',
    },
    {
      index: '02',
      title: 'Purpose',
      description:
        'Every feature, screen, and integration should earn its place by serving the people who rely on it.',
    },
    {
      index: '03',
      title: 'Quality',
      description:
        'Build carefully, test thoroughly, and refine continuously so the software remains dependable long after launch.',
    },
    {
      index: '04',
      title: 'Progress',
      description:
        'Create maintainable foundations that adapt calmly as your organization, users, and ambitions evolve.',
    },
  ],
  /** Full 8 values used on About page */
  companyValues: [
    {
      index: '01',
      title: 'Simplicity',
      description: 'We remove unnecessary screens, jargon, and layers so everyday users can finish tasks confidently.',
    },
    {
      index: '02',
      title: 'Reliability',
      description: 'Software should behave predictably under normal pressure, clear error states, and real business schedules.',
    },
    {
      index: '03',
      title: 'Innovation',
      description: 'For us, innovation means applying proven engineering and selective modern tools where they measurably reduce friction.',
    },
    {
      index: '04',
      title: 'Transparency',
      description: 'We communicate trade-offs, scope changes, limitations, and progress openly rather than hiding behind technical language.',
    },
    {
      index: '05',
      title: 'Responsibility',
      description: 'We treat client workflows, business data, and handover documentation with care and long-term ownership.',
    },
    {
      index: '06',
      title: 'Quality',
      description: 'We test core journeys, edge cases, responsiveness, and accessibility before calling any release ready.',
    },
    {
      index: '07',
      title: 'Continuous Learning',
      description: 'We stay curious about better architecture, accessibility practices, and practical automation without chasing hype.',
    },
    {
      index: '08',
      title: 'Customer Understanding',
      description: 'We spend time listening to the people operating the process daily—not only reading a high-level wish list.',
    },
  ],
  /** Honest capability maturity breakdown */
  capabilityMatrix: [
    {
      group: 'Services Currently Offered',
      note: 'Core disciplines this company is structured to plan, design, and build.',
      items: [
        'Custom web applications and corporate websites',
        'Business workflow and administrative software',
        'UI/UX wireframing, interface design, and design systems',
        'Cross-platform mobile application development planning and builds',
        'Practical API integrations and workflow automation',
      ],
    },
    {
      group: 'Technologies Currently Supported',
      note: 'Well-established tools selected based on project suitability.',
      items: [
        'Frontend: React, Next.js, TypeScript, Tailwind CSS',
        'Backend & APIs: Node.js, Express, Python',
        'Databases: PostgreSQL, MongoDB, MySQL',
        'Mobile: React Native, Flutter',
        'Deployment Hygiene: Docker, Git workflows, CI/CD pipelines',
      ],
    },
    {
      group: 'Capabilities Under Development',
      note: 'Areas actively being refined internally before broad commercial positioning.',
      items: [
        'Domain-specific internal starter kits for education and clinic workflows',
        'Structured document extraction and assisted internal search patterns',
        'Repeatable automated visual and accessibility regression suites',
      ],
    },
    {
      group: 'Future Areas of Interest',
      note: 'Long-term directions under exploration—not yet promoted as established services.',
      items: [
        'Specialized simulation and interactive learning products',
        'Regional language accessibility across public-facing software',
        'Original SaaS products addressing underserved operational workflows',
      ],
    },
  ],
  /** Homepage 4-stage summary */
  process: [
    {
      index: '01',
      title: 'Understand',
      summary: 'Listen closely to objectives, operational friction, constraints, and the people who will use the system every day.',
      deliverables: 'Problem framing, stakeholder notes, scope clarity',
    },
    {
      index: '02',
      title: 'Plan',
      summary: 'Translate requirements into an honest product direction, clean information architecture, and a phased engineering roadmap.',
      deliverables: 'System architecture, wireframes, milestone plan',
    },
    {
      index: '03',
      title: 'Build',
      summary: 'Design, engineer, and review in steady increments with transparent progress updates and structured quality testing.',
      deliverables: 'UI design, working software, test verification',
    },
    {
      index: '04',
      title: 'Improve',
      summary: 'Deploy cleanly, monitor real usage, support your team, and evolve the product thoughtfully over time.',
      deliverables: 'Deployment setup, documentation, iterative care',
    },
  ],
  /** Complete 8-stage development lifecycle for Approach page */
  lifecycleStages: [
    {
      index: '01',
      title: 'Initial Discussion',
      summary: 'A straightforward conversation to understand the business goal, current friction, and whether software is the right tool.',
      expectation: 'You share the high-level objective and existing context; we ask clarifying questions with no sales pressure.',
    },
    {
      index: '02',
      title: 'Requirement Analysis',
      summary: 'Map user roles, core workflows, integration points, constraints, and edge cases in plain written documentation.',
      expectation: 'Stakeholders review and refine the functional priorities so everyone agrees on what matters most first.',
    },
    {
      index: '03',
      title: 'Proposal & Planning',
      summary: 'Define scope boundaries, suggested architecture, phased milestones, and an honest effort estimate without artificial urgency.',
      expectation: 'You approve the proposed roadmap, milestone structure, and commercial terms before implementation begins.',
    },
    {
      index: '04',
      title: 'Design & Prototyping',
      summary: 'Create information architecture, wireframes, visual hierarchy, and interactive screens for early usability review.',
      expectation: 'Your team reviews key screens on desktop and mobile proportions so adjustments happen cheaply before coding.',
    },
    {
      index: '05',
      title: 'Development',
      summary: 'Build frontend, backend APIs, data models, and integrations in organized stages using version control and code review.',
      expectation: 'Periodic progress check-ins show real working increments rather than waiting until the end.',
    },
    {
      index: '06',
      title: 'Quality Assurance',
      summary: 'Verify core workflows, form validation, responsive breakpoints, accessibility basics, error states, and security hygiene.',
      expectation: 'A structured staging preview lets your team test real scenarios and report feedback before release.',
    },
    {
      index: '07',
      title: 'Deployment',
      summary: 'Configure production hosting, environment variables, domain routing, backup schedules, and clear handover notes.',
      expectation: 'You retain administrative ownership of repositories, domains, and cloud infrastructure accounts.',
    },
    {
      index: '08',
      title: 'Support & Improvement',
      summary: 'Provide agreed maintenance, bug fixes, dependency updates, and thoughtful follow-on phases based on real usage.',
      expectation: 'Ongoing improvements are scoped clearly and prioritized around measured operational needs.',
    },
  ],
  architectureLayers: [
    { layer: 'Frontend Architecture', detail: 'Modular React/TypeScript components, accessible semantics, route-based code splitting, and predictable state.' },
    { layer: 'Backend Architecture', detail: 'Clean service boundaries separating business logic, validation rules, and external integration adapters.' },
    { layer: 'Database Design', detail: 'Normalized relational schemas (PostgreSQL/MySQL) or document models (MongoDB) chosen for query clarity and integrity.' },
    { layer: 'API Architecture', detail: 'Versioned REST endpoints with explicit request validation, pagination, consistent error formats, and clear contracts.' },
    { layer: 'Authentication', detail: 'Least-privilege role-based access, secure session/token handling, and environment-isolated credentials.' },
    { layer: 'Integrations', detail: 'Resilient adapters for email, payments, messaging, accounting, or AI APIs with timeout and failure handling.' },
    { layer: 'Cloud Infrastructure', detail: 'Appropriately sized hosting with separation between development, staging, and production environments.' },
    { layer: 'Deployment', detail: 'Repeatable automated build pipelines, rollback awareness, and structured release checklists.' },
  ],
  engineeringPractices: [
    { title: 'Version Control', detail: 'Clean Git branches, descriptive commits, and traceable release history.' },
    { title: 'Code Review', detail: 'Structured review of logic, edge cases, readability, and security assumptions.' },
    { title: 'Testing', detail: 'Manual acceptance flows paired with automated checks for critical business rules.' },
    { title: 'Error Monitoring', detail: 'Clear logging and fallback UI boundaries so failures are diagnosed quickly.' },
    { title: 'Documentation', detail: 'Plain README setup guides, environment checklists, and data-model references.' },
    { title: 'Performance Optimization', detail: 'Lazy loading, lean bundles, responsive imagery, and restrained animations.' },
    { title: 'Backup Planning', detail: 'Documented database backup intervals and recovery testing expectations.' },
    { title: 'Security Considerations', detail: 'Input validation, safe rendering, secret isolation, and access control discipline.' },
  ],
  selectionCriteria: [
    'Business requirements and actual user workflows',
    'Expected traffic, responsiveness, and performance needs',
    'Realistic scalability without premature infrastructure overhead',
    'Long-term maintainability and availability of local talent',
    'Budget discipline and predictable hosting cost',
    'Compatibility with existing software, exports, and third-party APIs',
  ],
  techStack: [
    {
      category: 'Frontend',
      items: 'React, Next.js, TypeScript',
      note: 'Structured, accessible interfaces built for clarity and responsiveness.',
    },
    {
      category: 'Backend',
      items: 'Node.js, Express, Python',
      note: 'Clean APIs and maintainable application logic engineered around real workflows.',
    },
    {
      category: 'Mobile',
      items: 'React Native, Flutter',
      note: 'Reliable Android, iOS, and cross-platform experiences designed for daily use.',
    },
    {
      category: 'Database',
      items: 'MongoDB, PostgreSQL, MySQL',
      note: 'Data models chosen for integrity, reporting needs, and predictable growth.',
    },
    {
      category: 'AI & Automation',
      items: 'Machine Learning, LLM Integrations, AI APIs',
      note: 'Practical intelligence layered carefully onto verified business processes.',
    },
    {
      category: 'Infrastructure',
      items: 'Cloud Services, Docker, CI/CD',
      note: 'Disciplined deployment, observability, and repeatable environment setup.',
    },
  ],
  culturePillars: [
    {
      index: '01',
      title: 'How We Approach Problems',
      description:
        'Start by observing the actual workflow and asking direct questions before jumping to tools. We favor clear written problem statements over speculative feature lists.',
    },
    {
      index: '02',
      title: 'How Teams Collaborate',
      description:
        'Designers, engineers, and project partners work from shared documentation, calm asynchronous updates, and short review cycles with clear ownership.',
    },
    {
      index: '03',
      title: 'Learning & Experimentation',
      description:
        'Curiosity is encouraged inside controlled sandbox prototypes—testing new patterns, accessibility tools, and automation ideas carefully before adopting them for client work.',
    },
    {
      index: '04',
      title: 'Maintaining Engineering Quality',
      description:
        'Readable structure, version control, peer code reviews, validation on both ends, and realistic device testing protect long-term reliability.',
    },
    {
      index: '05',
      title: 'From Discussion to Implementation',
      description:
        'Ideas move steadily from notes and wireframes into small working staging builds so stakeholders see concrete progress early and steer calmly.',
    },
  ],
  workingPrinciples: [
    { title: 'Clarity Over Urgency', description: 'Well-scoped commitments prevent chaotic last-minute rework.' },
    { title: 'Respect for Craft', description: 'Small details in typography, errors, and edge cases reflect care.' },
    { title: 'Honest Feedback', description: 'Direct, respectful critique improves systems faster than polite ambiguity.' },
    { title: 'Shared Documentation', description: 'Important decisions live in plain written records, not buried messages.' },
  ],
  applicationProcess: [
    {
      index: '01',
      title: 'Profile Review',
      detail: 'We review your submitted note, portfolio or GitHub work, and resume carefully when relevant roles open.',
    },
    {
      index: '02',
      title: 'Introductory Conversation',
      detail: 'A short, calm call to understand your background, interests, and what kind of work energizes you.',
    },
    {
      index: '03',
      title: 'Practical Discussion',
      detail: 'A realistic walk-through of past work or a small domain-relevant problem—never unpaid marathon assignments.',
    },
    {
      index: '04',
      title: 'Clear Decision & Feedback',
      detail: 'Transparent communication on next steps, expectations, and honest feedback regardless of outcome.',
    },
  ],
  trustRegistry: {
    officialDetails: [
      { label: 'Trading Name', value: 'Kshetra Systems' },
      { label: 'Legal Entity Name', value: 'Pending confirmation — editable in site configuration' },
      { label: 'Origin', value: 'Uttar Pradesh, India' },
      { label: 'Business Email', value: 'hello@kshetrasystems.com' },
    ],
    registrations: [] as { name: string; identifier: string; issuedBy: string }[],
    certifications: [] as { name: string; issuer: string; validPeriod: string }[],
    awards: [] as { title: string; organization: string; year: string }[],
    authorizedPartners: [] as { name: string; scope: string }[],
    testimonials: [] as { quote: string; author: string; role: string; organization: string }[],
    clientLogos: [] as { name: string; note?: string }[],
  },
  credentialsPlaceholders: [
    { label: 'Business Registration', status: 'Pending confirmation — editable field' },
    { label: 'Certifications', status: 'None claimed until formally issued and verified' },
    { label: 'Official Partnerships', status: 'Editable slot for authorized partners only' },
    { label: 'Awards & Memberships', status: 'No unverified awards or memberships displayed' },
  ],
  partnerships: [
    {
      index: '01',
      title: 'Academic Collaborations',
      description: 'Exploring research prototypes, workshops, curriculum projects, and practical learning initiatives with colleges and universities.',
      examples: 'Student capstone mentoring · Applied workshops · Lab software prototypes',
    },
    {
      index: '02',
      title: 'Technology Partnerships',
      description: 'Collaborating with infrastructure, tooling, cloud, and engineering specialists on complementary technical scopes.',
      examples: 'API integrations · Infrastructure advisory · Shared delivery capability',
    },
    {
      index: '03',
      title: 'Business Partnerships',
      description: 'Supporting domain experts, consultancies, and regional enterprises building dependable digital offerings.',
      examples: 'Co-delivered client engagements · Domain software initiatives',
    },
    {
      index: '04',
      title: 'Startup Collaborations',
      description: 'Working alongside early-stage founders to translate validated ideas into focused, maintainable first versions.',
      examples: 'Product scoping · Prototyping · First-release engineering',
    },
    {
      index: '05',
      title: 'Research Collaborations',
      description: 'Partnering on structured applied software studies, simulation interfaces, accessibility tests, and responsible AI workflows.',
      examples: 'Interactive tooling · Workflow evaluation · Open documentation',
    },
  ],
} as const;