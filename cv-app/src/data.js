export const EMAIL = 'kristian.handoko97@gmail.com';
export const PHONE_LABEL = '+62 858-8555-2323';
export const PHONE_HREF = 'tel:+6285885552323';
export const LINKEDIN = 'https://www.linkedin.com/in/kristian-handoko-5b7638457/';
export const GITHUB = 'https://github.com/testKpower/kristianhandoko';

export const nav = [
  ['impact', 'Impact'],
  ['architecture', 'Engineering'],
  ['management', 'Leadership'],
  ['experience', 'Experience'],
  ['scope', 'Stack'],
  ['education', 'Education'],
];

export const snapshot = [
  ['125', 'Projects delivered, 2021–2026'],
  ['85%', 'Release-success rate without rollback'],
  ['67%', 'Faster deployment through CI/CD'],
  ['7 min', 'Average incident MTTR'],
];

export const managementFocus = [
  {
    eyebrow: 'People & Performance',
    title: '5 Engineers · 2 QA',
    text: 'Identify performance gaps early, deliver structured feedback, build measurable improvement plans, and grow engineers through 1:1s and clear ownership.',
  },
  {
    eyebrow: 'Conflict & Cross-team',
    title: 'Resolve dependencies early',
    text: 'Navigate competing priorities across Product, Business, Marketing, Design and QA to resolve cross-team dependencies and align on shared targets.',
  },
  {
    eyebrow: 'Hiring & Development',
    title: 'Build team capability',
    text: 'Lead technical recruitment and candidate evaluation, onboard engineers effectively, and develop individual contributors into independent project leads.',
  },
  {
    eyebrow: 'Strategic Decisions',
    title: 'Balance speed, risk and debt',
    text: 'Make explicit trade-offs between business priority, delivery timeline, technical debt and system reliability based on risk and customer impact.',
  },
];

export const cases = [
  {
    title: 'Multi-brand commerce',
    impact: 'Led B2C and B2B delivery across storefronts, authentication, payment terms, checkout, content management and marketing dashboards—improving transaction reliability and supporting sales achievement.',
  },
  {
    title: 'Cross-brand customer unification',
    impact: 'Led technical design for account unification across Informa, Azko, Toys Kingdom and Ruparupa serving 10M+ customers, achieving a 2% error rate in 2025 (tracked via Microsoft Clarity) while managing identity rules, service ownership and migration risks.',
  },
  {
    title: 'Self-serve campaign CMS',
    impact: 'Co-owned self-serve tools for campaign pages, banners, CMS blocks and pop-ups, enabling marketing teams to launch campaigns faster without waiting on engineering.',
  },
];

export const engineeringPillars = [
  {
    eyebrow: 'Architecture',
    title: 'Microservices with clear boundaries',
    text: 'Defined module ownership, API contracts and integration boundaries across commerce services using Swagger and Postman to reduce cross-team friction.',
  },
  {
    eyebrow: 'Delivery engineering',
    title: 'Faster, safer releases',
    text: 'Cut deployment time from 15 to 5 minutes with CI/CD and reduced post-release Sev 2 and Sev 3 defects by 80%, lowering transaction-impacting errors.',
  },
  {
    eyebrow: 'Reliability',
    title: 'Protect transactions & uptime',
    text: 'Used Grafana, Google Chat alerts, Microsoft Clarity and New Relic to cut incident MTTR to 7 minutes, minimising downtime and protecting customer checkout flows.',
  },
  {
    eyebrow: 'Security & performance',
    title: 'Guardrails in the platform',
    text: 'Applied RBAC, JWT and audit-log requirements, OWASP-informed checks, and Redis cache-key and TTL design on AWS to keep high-traffic journeys smooth.',
  },
];

export const hardSkills = [
  ['Team capacity planning.', 'Balance delivery commitments with the capacity of a cross-functional team of engineers and QA, so plans remain realistic before sprint lock.'],
  ['Engineering quality.', 'Use review standards plus QA and analytics gates to make quality part of delivery.'],
  ['Technical delivery.', 'Define API contracts, integration boundaries, dependencies and release gates with Product, QA and platform teams.'],
  ['System ownership.', 'Keep module ownership, service handoffs and cross-brand account migration responsibilities current as teams and brands change.'],
  ['Data & AI delivery.', 'Use analytics, performance signals and practical AI tooling to validate releases and reduce manual work.'],
];

export const softSkills = [
  ['Coaching & mentoring.', 'Use structured 1:1s, technical feedback and context-driven delegation to help engineers grow.'],
  ['Stakeholder alignment.', 'Translate technical constraints into product and business decisions.'],
  ['Clear expectations.', 'Agree review rules, ownership and working norms in the open.'],
  ['Trade-off communication.', 'Make the cost of each option visible early in planning.'],
  ['Shared ownership.', 'Build continuity through documentation and clear responsibility across Engineering and QA.'],
];

export const experience = [
  {
    when: 'Jul 2026 \u2014 Present',
    role: 'Engineering Manager',
    org: 'PT Omni Digitama Internusa \u00b7 Commerce Platform Team (5 Engineers, 2 QA)',
    items: [
      'Manage a cross-functional delivery team of 5 Engineers and 2 QA across B2C and B2B commerce, leading hiring, candidate evaluation, and capability development.',
      'Drive people and performance management through structured 1:1s, direct feedback, measurable improvement plans, and context-driven delegation.',
      'Resolve cross-team dependencies and competing priorities across Product, Business, Marketing, Design and QA, making explicit trade-offs between timeline, tech debt and system reliability.',
      'Tie delivery and reliability metrics to business outcomes—minimising downtime, accelerating incident resolution, and protecting transaction completion rates.',
      'Built an internal AI agent with Mastra AI that reads technical documentation I authored and turns it into setup guidance, expected outcomes and pre-launch risk checks.',
    ],
  },
  {
    when: 'Feb 2025 \u2014 Jun 2026',
    role: 'Frontend Engineering Lead',
    org: 'PT Omni Digitama Internusa \u00b7 Retail Commerce, Growth & Platform',
    items: [
      'Defined frontend architecture direction—evaluating Micro Frontend vs. Modular Monolith patterns, component architecture standards, and state management strategy across B2C and B2B commerce.',
      'Owned web performance (Google Core Web Vitals), frontend security, observability standards, and technical-debt reduction across storefronts, checkout, CMS, marketing dashboards, and cross-brand account unification (10M+ customers, 2% error rate in 2025 via Clarity).',
      'Developed four Engineers to lead projects independently from 2025.',
    ],
  },
  {
    when: 'Mar 2022 \u2014 Jan 2025',
    role: 'Frontend Lead',
    org: 'PT Omni Digitama Internusa \u00b7 Multi-brand Retail Commerce',
    items: [
      'Managed workload distribution and delivery timelines for 6 developers across multi-brand retail-commerce and event-page initiatives.',
      'Ensured reliable Express.js API integrations, UI implementation quality, and release readiness in close coordination with Product and QA.',
      'Mentored four Engineers who were promoted across 2024 and 2025.',
    ],
  },
  {
    when: 'Mar 2020 \u2014 Feb 2022',
    role: 'Frontend Engineer',
    org: 'PT Omni Digitama Internusa \u00b7 Web, Mobile App & Campaign CMS',
    items: [
      'Co-owned a self-serve campaign CMS for microsites, banners, reusable content blocks and pop-ups.',
      'Built the mobile app Product Detail Page in React Native and styled-components.',
      'Modernised campaign-CMS tooling with a React Scripts, Webpack and Babel upgrade.',
    ],
  },
  {
    when: 'Mar 2019 \u2014 Feb 2020',
    role: 'Frontend Developer',
    org: 'PT Omni Digitama Internusa \u00b7 Multi-brand Retail Platform',
    items: [
      'Developed customer-facing retail-commerce features and supported product delivery with frontend implementation and QA collaboration.',
    ],
  },
  {
    when: 'Mar 2018 \u2014 Feb 2019',
    role: 'Frontend Developer Intern (Problem Fixer)',
    org: 'PT Omni Digitama Internusa \u00b7 Multi-brand Retail Platform',
    items: [
      'Fixed production issues on the e-commerce product-detail page (React.js, Express.js, Redis, Redux, Bootstrap 3).',
      'Created responsive HTML scaffolding for the desktop and mobile order-management dashboard.',
    ],
  },
];

export const scope = [
  ['Frontend & Build', ['React.js', 'Next.js', 'React Native', 'styled-components', 'Redux', 'React Query']],
  ['Backend, Cloud & APIs', ['Express.js', 'Microservices', 'Redis', 'Mastra AI', 'AWS S3', 'CloudFront', 'Swagger']],
  ['Observability & Delivery', ['Grafana', 'New Relic', 'Microsoft Clarity', 'Mixpanel', 'Google Analytics', 'DataLayer', 'CI/CD']],
];

export const education = [
  ['2024', 'Master of Informatics (S2)'],
  ['2019', 'Bachelor of Informatics (S1)'],
];

export const courses = [
  ['Jul 2024', 'Generative AI Discovery', 'Google Cloud'],
  ['Nov 2023', 'AWS Cloud Financial Management for Builders', 'AWS'],
  ['Nov 2023', 'Architecting on AWS', 'AWS'],
  ['Oct 2023', 'AWS Technical Essentials', 'AWS'],
  ['Sep 2022', 'Modern Architecture on AWS Cloud', 'AWS'],
  ['Dec 2020', 'Speaker — BINUS Virtual Job Expo 35', 'BINUS University'],
];
