export const EMAIL = 'kristian.handoko97@gmail.com';
export const PHONE_LABEL = '+62 858-8555-2323';
export const PHONE_HREF = 'tel:+6285885552323';
export const LINKEDIN = 'https://www.linkedin.com/in/kristian-handoko-048363191/';

export const nav = [
  ['snapshot', 'Snapshot'],
  ['management', 'EM focus'],
  ['cases', 'Key impact'],
  ['skillset', 'Skillset'],
  ['experience', 'Experience'],
  ['scope', 'Tech scope'],
  ['education', 'Education'],
];

export const snapshot = [
  ['8 years', 'At PT Omni Digitama Internusa'],
  ['Intern -> EM', 'Grown within one ecosystem'],
  ['B2C & B2B', 'Multi-brand retail commerce'],
  ['M.T.I. BINUS', 'Master of Informatics, 2024'],
];

export const managementFocus = [
  {
    eyebrow: 'People growth',
    title: '5 Engineers · 2 QA',
    text: 'Build team capability through hiring, structured 1:1s, mentoring, onboarding and clear ownership.',
  },
  {
    eyebrow: 'Delivery health',
    title: 'Plan early, learn from releases',
    text: 'Make capacity, scope and dependencies visible before sprint lock; review commitments, lead time and post-release quality.',
  },
  {
    eyebrow: 'Business alignment',
    title: 'Connect delivery to customer value',
    text: 'Align Product, Business, Marketing, Design and QA around the customer outcome, adoption signals and release priorities.',
  },
  {
    eyebrow: 'Engineering judgment',
    title: 'Protect quality and momentum',
    text: 'Use review standards, ownership maps, release checks and technical-debt prioritisation to make risks visible early.',
  },
];

export const cases = [
  {
    title: 'Multi-brand B2B commerce',
    impact: 'Led delivery across storefront, B2B authentication, payment terms, manual checkout, and customer, order, and negotiation dashboards.',
  },
  {
    title: 'Cross-brand customer unification',
    impact: 'Coordinated customer-account unification across multiple retail brands, with clear module ownership and handoffs.',
  },
  {
    title: 'Self-serve campaign CMS',
    impact: 'Co-owned self-serve tools for campaign pages, banners, CMS blocks, and pop-ups, reducing marketing dependency on engineers.',
  },
];

export const hardSkills = [
  ['Team capacity planning.', 'Balance delivery commitments with the capacity of a cross-functional team of engineers and QA, so plans remain realistic before sprint lock.'],
  ['Engineering quality.', 'Use review standards plus QA and analytics gates to make quality part of delivery.'],
  ['Technical delivery.', 'Surface dependencies, trade-offs and tracking gaps before sprint lock.'],
  ['System ownership.', 'Keep module ownership and handoff documentation current as teams and brands change.'],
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
    when: 'Aug 2026 \u2014 Present',
    role: 'Engineering Manager',
    org: 'Commerce Platform Team \u00b7 5 Engineers, 2 QA',
    items: [
      'Manage a cross-functional delivery team of 5 Engineers and 2 QA, while contributing to hiring full-stack engineers for upcoming product initiatives.',
      'Run structured 1:1s and mentor engineers through technical feedback, context-driven delegation and clear ownership.',
      'Set review standards and align Product, Business and Engineering before sprint lock to keep quality and delivery predictable.',
      'Built an AWS Bedrock-powered internal agent that reads technical documentation I authored and turns it into setup guidance, expected outcomes and pre-launch risk checks.',
    ],
  },
  {
    when: '2022 \u2014 Jul 2026',
    role: 'Tech Lead',
    org: 'B2B Commerce, Growth & Platform \u00b7 Full-stack Engineering Team',
    items: [
      'Led an all-full-stack team that grew from 4 Engineers and 2 Interns at the start of the role, to 5 Engineers in 2023, and 4 Engineers in 2024.',
      'Led technical delivery for multi-brand B2B commerce: storefront, authentication, payment terms, manual checkout, and customer, order, and negotiation dashboards.',
      'Managed cross-brand customer-account unification, with analytics and page-performance checks built into delivery.',
    ],
  },
  {
    when: '2019 \u2014 2021',
    role: 'Frontend Developer / Frontend Engineer',
    org: 'Web, Mobile App & Campaign CMS',
    items: [
      'Co-owned a self-serve campaign CMS for microsites, banners, reusable content blocks and pop-ups.',
      'Built the mobile app Product Detail Page in React Native and styled-components.',
      'Modernised campaign-CMS tooling with a React Scripts, Webpack and Babel upgrade.',
    ],
  },
  {
    when: '2018',
    role: 'Frontend Developer Intern (Problem Fixer)',
    org: 'Multi-brand retail platform',
    items: [
      'Fixed production issues on the e-commerce product-detail page (React.js, Express.js, Redis, Redux, Bootstrap 3).',
      'Created responsive HTML scaffolding for the desktop and mobile order-management dashboard.',
    ],
  },
];

export const scope = [
  ['Frontend & Build', ['React.js', 'Next.js', 'React Native', 'styled-components', 'Redux', 'React Query']],
  ['Backend, Cloud & AI', ['Express.js', 'Redis', 'AWS Bedrock', 'AWS S3', 'CloudFront']],
  ['Search, Data & Delivery', ['Algolia', 'Mixpanel', 'Google Analytics', 'DataLayer', 'Scrum', 'Technical Documentation']],
];

export const education = [
  ['2024', 'Master of Informatics (S2)'],
  ['2019', 'Bachelor of Informatics (S1)'],
];
