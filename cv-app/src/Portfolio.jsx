import { EMAIL, GITHUB, LINKEDIN, PHONE_LABEL } from './data.js';

const experience = [
  {
    period: 'Jul 2026 — Present',
    title: 'Engineering Manager',
    company: 'PT Omni Digitama Internusa (Kawan Lama Internusa)',
    location: 'Bekasi, Indonesia',
    bullets: [
      'Lead a cross-functional Commerce Platform team of 5 Engineers and 2 QA across B2C and B2B commerce, driving structured 1:1s, direct feedback, performance gap identification, and measurable improvement plans.',
      'Raise the technical hiring bar through structured candidate evaluation, onboarding, and explicit service ownership—reducing single-person dependency across core commerce modules.',
      'Align roadmap execution and resolve cross-team dependencies across Product, Business, Marketing, Design, and QA to keep shared business targets on track.',
      'Govern architecture, security, and technical-debt trade-offs—enforcing RBAC, JWT, OWASP-informed checks, and Redis caching guardrails without stalling delivery velocity.',
      'Enforce code review standards, API contract discipline, and CI/CD release gates—sustaining an 85% rollback-free release rate and 67% faster deployments (15 to 5 minutes).',
      'Tie observability (Grafana, New Relic, Microsoft Clarity, Google Chat alerts) to business outcomes, maintaining a 7-minute average MTTR and 80% fewer post-release Sev 2/3 defects to protect checkout and sales.',
      'Drive AI-assisted engineering productivity by introducing an internal Mastra AI agent that converts technical documentation into setup guidance, expected outcomes, and pre-launch risk checks.',
    ],
  },
  {
    period: 'Feb 2025 — Jun 2026',
    title: 'Frontend Engineering Lead',
    company: 'PT Omni Digitama Internusa (Kawan Lama Internusa)',
    location: 'Bekasi, Indonesia',
    bullets: [
      'Defined frontend architecture direction—evaluating Micro Frontend vs. Modular Monolith patterns, component architecture standards, and state management strategy across B2C and B2B commerce.',
      'Owned web performance (Google Core Web Vitals), frontend security, observability standards, and technical-debt reduction across storefronts, checkout, CMS, marketing dashboards, and cross-brand account unification (10M+ customers, 2% error rate in 2025 via Clarity).',
      'Interviewed 3 developer candidates, mentored 6 Engineers and 5 Interns, and developed 4 Engineers to lead projects independently from 2025.',
    ],
  },
  {
    period: 'Mar 2022 — Jan 2025',
    title: 'Frontend Lead',
    company: 'PT Omni Digitama Internusa (Kawan Lama Internusa)',
    location: 'Bekasi, Indonesia',
    bullets: [
      'Managed workload distribution and delivery timelines for 6 developers across multi-brand retail-commerce and event-page initiatives.',
      'Ensured reliable Express.js API integrations, UI implementation quality, and release readiness in close coordination with Product and QA.',
      'Mentored 4 Engineers who were promoted across 2024 and 2025.',
    ],
  },
  {
    period: 'Mar 2020 — Feb 2022',
    title: 'Frontend Engineer',
    company: 'PT Omni Digitama Internusa (Kawan Lama Internusa)',
    location: 'Bekasi, Indonesia',
    bullets: [
      'Co-owned a self-serve campaign CMS and built mobile product-detail experiences in React Native.',
    ],
  },
  {
    period: 'Mar 2019 — Feb 2020',
    title: 'Frontend Developer',
    company: 'PT Omni Digitama Internusa (Kawan Lama Internusa)',
    location: 'Bekasi, Indonesia',
    bullets: [
      'Developed customer-facing retail-commerce features and supported product delivery with frontend implementation and QA collaboration.',
    ],
  },
  {
    period: 'Mar 2018 — Feb 2019',
    title: 'Frontend Developer Intern',
    company: 'PT Omni Digitama Internusa (Kawan Lama Internusa)',
    location: 'Bekasi, Indonesia',
    bullets: [
      'Resolved production issues in e-commerce product-detail flows and built responsive order-management interfaces.',
    ],
  },
];

const hardSkillGroups = [
  ['Architecture & Code', 'Microservices, Monolith, Event-Driven, System Design, REST/GraphQL/API Gateway, SQL/NoSQL, SOLID, Distributed Systems, JavaScript, Python, Go, Java, Rust, React, React Native, Node.js, Redis, Mastra AI'],
  ['DevOps & Reliability', 'CI/CD, AWS, Docker/Kubernetes, Observability, Incident Management, SLA/SLO/SLI'],
  ['Security', 'OWASP, Secure SDLC, Vulnerability Management, OAuth2/JWT/RBAC, Security Incident Response, Data Protection'],
  ['Engineering Management', 'Project Management, Scrum, Resource Planning, Technical Debt, Engineering Metrics, Budget & Vendor Management'],
  ['Data & Metrics', 'DORA Metrics, MTTR, Change Failure Rate, Deployment Frequency, Lead Time, Error-free Sessions, SLA Compliance'],
];

const softSkills = [
  'Leadership', 'Communication', 'Decision Making', 'Problem Solving',
  'Conflict Resolution', 'Critical Thinking', 'Strategic Thinking', 'Emotional Intelligence',
  'Delegation', 'Coaching & Mentoring', 'Negotiation', 'Adaptability',
];

const projects = [
  {
    title: 'Cross-Brand Customer Unification',
    detail: 'Unified accounts across Informa, Azko, Toys Kingdom and Ruparupa serving 10M+ users with a 2% error rate in 2025 (Microsoft Clarity).',
  },
  {
    title: 'Internal AI Launch-Readiness Agent',
    detail: 'Built with Mastra AI to turn technical documentation into setup guidance, expected outcomes and pre-launch risk checks.',
  },
  {
    title: 'Self-Serve Campaign CMS',
    detail: 'Co-owned self-serve tooling for campaign pages, banners, reusable blocks and pop-ups, accelerating marketing launches.',
  },
];

const achievements = [
  {
    title: 'Platform Scale',
    metric: '10M+',
    text: 'Customers unified across 4 retail brands, maintaining a 2% error rate in 2025.',
  },
  {
    title: 'Engineering Delivery',
    metric: '125',
    text: 'Projects delivered across commerce platforms, supported by an 85% release-success rate.',
  },
  {
    title: 'Platform Reliability',
    metric: '80%',
    text: 'Reduction in post-release Sev 2/3 defects, with a 7-minute average MTTR.',
  },
  {
    title: 'People Leadership',
    metric: '4 + 4',
    text: 'Engineers promoted and 4 developed to independently lead projects since 2025.',
  },
];

const languages = [
  { name: 'Indonesian', level: 'Native', score: 5 },
  { name: 'English', level: 'Intermediate', score: 3 },
];

const courses = [
  { title: 'Generative AI Discovery', issuer: 'Google Cloud · Jul 2024' },
  { title: 'AWS Cloud Financial Management for Builders', issuer: 'AWS · Nov 2023' },
  { title: 'Architecting on AWS', issuer: 'AWS · Nov 2023' },
  { title: 'AWS Technical Essentials', issuer: 'AWS · Oct 2023' },
  { title: 'Modern Architecture on AWS Cloud', issuer: 'AWS · Sep 2022' },
  { title: 'Speaker — BINUS Virtual Job Expo 35', issuer: 'BINUS University · Dec 2020' },
];

export default function Portfolio() {
  return (
    <div className="overflow-x-auto bg-white print:overflow-visible">
    <main className="portfolio-page mx-auto min-w-[760px] max-w-[900px] bg-white px-10 py-10 text-[13px] leading-[1.35] text-[#1d1d1b] print:min-w-0 print:max-w-none print:px-0 print:py-0">
      <div className="mb-5 flex items-center justify-between gap-3 print:hidden">
        <a
          href="./"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#d6d6d6] px-3.5 py-1.5 text-xs font-semibold text-[#333] no-underline hover:border-[#1684ef] hover:text-[#1684ef]"
        >
          ← Back to CV
        </a>
        <button
          type="button"
          onClick={() => window.print()}
          className="cursor-pointer rounded-full bg-[#1684ef] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#126dc6]"
        >
          Print / Save PDF
        </button>
      </div>
      <header className="flex items-center justify-between gap-6 border-t-[3px] border-black pt-5 pb-4">
        <div>
          <h1 className="font-sans text-[2.2rem] font-bold leading-none tracking-[-0.04em] sm:text-[2.7rem]">KRISTIAN HANDOKO WIJAYA</h1>
          <p className="mt-1 text-[1.02rem] font-bold leading-tight text-[#1684ef]">Software Engineering Manager <span className="text-[#555]">|</span> Retail Commerce <span className="text-[#555]">|</span> Platform Reliability</p>
          <address className="mt-2 flex flex-wrap gap-x-2 gap-y-1 not-italic text-[0.78rem] font-medium text-[#444]">
            Bekasi, Indonesia <span aria-hidden="true">·</span> {PHONE_LABEL} <span aria-hidden="true">·</span>{' '}
            {EMAIL} <span aria-hidden="true">·</span>{' '}
            <span>{LINKEDIN.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span> <span aria-hidden="true">·</span>{' '}
            <span>{GITHUB.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
          </address>
        </div>
        <img
          src={`${import.meta.env.BASE_URL}photo/kristian-640.jpg`}
          alt="Kristian Handoko Wijaya"
          width="160"
          height="160"
          className="size-28 shrink-0 rounded-full border-2 border-[#e5e7eb] object-cover object-[center_top] sm:size-40 print:size-36"
        />
      </header>

      <div className="grid grid-cols-[1.5fr_1fr] gap-x-9 gap-y-0 print:gap-x-7">
        <div>
          <ResumeSection label="Summary">
            <p>
              Software Engineering Manager with 8 years of progressive experience in multi-brand retail technology, growing from Frontend Intern to Engineering Manager. Currently lead a cross-functional team of 5 Engineers and 2 QA delivering B2C and B2B commerce platforms for 10M+ unified customers across Informa, Azko, Toys Kingdom, and Ruparupa. Combine hands-on technical governance—microservices, AWS, Redis, observability, and Mastra AI workflows—with structured people management and stakeholder alignment, sustaining 85% rollback-free releases, 7-minute MTTR, and 80% fewer post-release defects.
            </p>
          </ResumeSection>

          <ResumeSection label="Experience">
            <div className="space-y-4 print:space-y-3">
          {experience.map((role) => (
            <article key={`${role.period}-${role.title}`} className="border-b border-dashed border-[#c9c9c9] pb-3 last:border-b-0 print:break-inside-avoid">
              <div>
                <h2 className="text-[1.07rem] font-medium leading-tight">{role.title}</h2>
                <p className="mt-0.5 text-[0.78rem] font-bold text-[#1684ef]">{role.company}</p>
                <p className="mb-1.5 text-[0.72rem] text-[#555]">{role.period} <span aria-hidden="true">·</span> {role.location}</p>
                <ul className="list-disc space-y-0.5 pl-4 marker:text-[#444]">
                  {role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </div>
            </article>
          ))}
            </div>
          </ResumeSection>

          <ResumeSection label="Education">
            <h2 className="text-[1.05rem] font-medium leading-tight">Bina Nusantara (BINUS) University</h2>
            <p className="mt-1 font-bold text-[#1684ef]">Master of Informatics · 2024</p>
            <p>Bachelor of Informatics · 2019</p>
          </ResumeSection>

          <ResumeSection label="Skills">
            <div className="grid grid-cols-[1.4fr_1fr] gap-6">
              <div>
                <h3 className="mb-2 text-[0.75rem] font-bold uppercase tracking-wider text-[#1684ef]">Hard Skills</h3>
                <ul className="space-y-1.5 p-0 list-none">
                  {hardSkillGroups.map(([group, items]) => (
                    <li key={group} className="leading-snug">
                      <strong className="text-[#1d1d1b]">{group}:</strong>{' '}
                      <span className="text-[#444]">{items}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 text-[0.75rem] font-bold uppercase tracking-wider text-[#1684ef]">Soft Skills</h3>
                <ul className="flex list-none flex-wrap gap-x-3 gap-y-1.5 p-0">
                  {softSkills.map((skill) => <li key={skill} className="border-b border-[#bbb] pb-0.5 font-semibold">{skill}</li>)}
                </ul>
              </div>
            </div>
          </ResumeSection>
        </div>

        <aside>
          <ResumeSection label="Projects">
            <ul className="space-y-2.5">
              {projects.map((p) => (
                <li key={p.title} className="border-b border-dashed border-[#c9c9c9] pb-2.5 last:border-b-0 print:break-inside-avoid">
                  <strong className="block text-[#1684ef]">{p.title}</strong>
                  <span>{p.detail}</span>
                </li>
              ))}
            </ul>
          </ResumeSection>

          <ResumeSection label="Key achievements">
            <ul className="space-y-2.5">
              {achievements.map((item) => (
                <li key={item.title} className="border-b border-dashed border-[#c9c9c9] pb-2.5 last:border-b-0 print:break-inside-avoid">
                  <div className="flex items-baseline justify-between gap-2">
                    <strong className="font-semibold text-[#1d1d1b]">{item.title}</strong>
                    <strong className="text-[1.15rem] leading-none text-[#1684ef]">{item.metric}</strong>
                  </div>
                  <p className="mt-0.5 text-[#333]">{item.text}</p>
                </li>
              ))}
            </ul>
          </ResumeSection>

          <ResumeSection label="Languages">
            <ul className="space-y-2">
              {languages.map((lang) => (
                <li key={lang.name} className="flex items-center justify-between gap-2">
                  <div>
                    <strong className="block leading-tight">{lang.name}</strong>
                    <span className="text-[0.75rem] text-[#555]">{lang.level}</span>
                  </div>
                  <div className="flex gap-1" aria-label={`${lang.name} proficiency ${lang.score} of 5`}>
                    {[1, 2, 3, 4, 5].map((dot) => (
                      <span
                        key={dot}
                        className={`inline-block size-2.5 rounded-full ${dot <= lang.score ? 'bg-[#1684ef]' : 'bg-[#dcdcdc]'}`}
                      />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </ResumeSection>

          <ResumeSection label="Training & courses">
            <ul className="space-y-2">
              {courses.map((c) => (
                <li key={c.title} className="border-b border-dashed border-[#c9c9c9] pb-2 last:border-b-0 print:break-inside-avoid">
                  <strong className="block leading-snug text-[#1684ef]">{c.title}</strong>
                  <span className="text-[0.75rem] text-[#555]">{c.issuer}</span>
                </li>
              ))}
            </ul>
          </ResumeSection>
        </aside>
      </div>
    </main>
    </div>
  );
}

function ResumeSection({ label, children }) {
  return (
    <section className="pt-5 pb-1 print:pt-3">
      <h2 className="mb-2 border-b-[3px] border-black pb-1 text-[1.15rem] font-bold uppercase leading-none tracking-[-0.02em]">{label}</h2>
      {children}
    </section>
  );
}
