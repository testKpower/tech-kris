import { useEffect, useRef, useState } from 'react';
import { EMAIL, LINKEDIN, PHONE_HREF, PHONE_LABEL } from './data.js';

const experience = [
  {
    period: 'Aug 2026 — Present',
    title: 'Engineering Manager',
    company: 'PT Omni Digitama Internusa (Kawan Lama Internusa)',
    location: 'Bekasi, Indonesia',
    bullets: [
      'Lead a cross-functional Commerce Platform team of 5 Engineers and 2 QA across B2B commerce, platform delivery and engineering quality.',
      'Prioritise higher-value initiatives and manage timelines so critical user journeys remain on schedule.',
      'Set review standards and delivery practices; built an AI-enabled internal tool that turns technical documentation into launch guidance and risk checks.',
    ],
  },
  {
    period: '2022 — Jul 2026',
    title: 'Tech Lead',
    company: 'PT Omni Digitama Internusa (Kawan Lama Internusa)',
    location: 'Bekasi, Indonesia',
    bullets: [
      'Led an all-full-stack team that grew from 4 Engineers and 2 Interns to 5 Engineers, then 4 Engineers.',
      'Interviewed 3 developer candidates and led structured onboarding, from kickoff through full readiness.',
      'Delivered multi-brand B2B commerce and cross-brand customer-account unification with analytics and performance checks.',
    ],
  },
  {
    period: '2019 — 2021',
    title: 'Frontend Engineer',
    company: 'PT Omni Digitama Internusa (Kawan Lama Internusa)',
    location: 'Bekasi, Indonesia',
    bullets: [
      'Co-owned a self-serve campaign CMS and built mobile product-detail experiences in React Native.',
    ],
  },
  {
    period: '2018',
    title: 'Frontend Developer Intern',
    company: 'PT Omni Digitama Internusa (Kawan Lama Internusa)',
    location: 'Bekasi, Indonesia',
    bullets: [
      'Resolved production issues in e-commerce product-detail flows and built responsive order-management interfaces.',
    ],
  },
];

const skills = [
  ['People leadership & growth', 'Interviewed 3 developer candidates; mentored 6 Engineers and 5 Interns across Tech Lead and Engineering Manager roles'],
  ['Hard skills', 'Value-based prioritisation, capacity and timeline planning, dependency management, code review, QA, analytics and release readiness'],
  ['Soft skills', 'Stakeholder alignment, clear communication, mentoring, technical feedback, delegation and ownership building'],
  ['Technical context', 'Commerce platforms, React, React Native, Node.js / Express, cloud services and AI-enabled internal tooling'],
];

export default function Portfolio() {
  return (
    <main className="portfolio-page mx-auto max-w-[900px] bg-white px-6 py-10 text-[13px] leading-[1.42] text-[#1d1d1b] sm:px-12 sm:py-14 print:max-w-none print:px-0 print:py-0">
      <header className="relative border-b-2 border-[#232323] pb-5 text-center sm:pr-32">
        <div>
          <h1 className="font-display text-[2rem] font-semibold leading-tight tracking-tight sm:text-[2.35rem]">Kristian Handoko Wijaya</h1>
          <p className="mt-1 font-semibold tracking-[0.12em] text-[#444]">ENGINEERING MANAGER · COMMERCE PLATFORM</p>
          <address className="mt-3 not-italic text-[#333]">
            Bekasi, Indonesia <span aria-hidden="true">·</span> <a href={PHONE_HREF}>{PHONE_LABEL}</a> <span aria-hidden="true">·</span>{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a> <span aria-hidden="true">·</span>{' '}
            <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
          </address>
        </div>
        <div className="mx-auto mt-4 sm:absolute sm:top-0 sm:right-0 sm:mt-0">
          <PortfolioPhoto />
        </div>
      </header>

      <PortfolioSection label="Profile">
        <p className="max-w-[78ch]">
          Engineering Manager with 8 years in multi-brand retail technology, progressing from Frontend Intern to Tech Lead and Engineering Manager. Leads a 7-person Engineering and QA team across B2B commerce, platform delivery, people growth and release quality.
        </p>
      </PortfolioSection>

      <PortfolioSection label="Experience">
        <div className="space-y-6 print:space-y-3">
          {experience.map((role) => (
            <article key={`${role.period}-${role.title}`} className="grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-5 print:break-inside-avoid">
              <p className="font-semibold text-[#4b4b4b]">{role.period}</p>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h2 className="font-display text-[1.25rem] font-semibold leading-tight">{role.title}</h2>
                  <p className="text-xs text-[#555]">{role.location}</p>
                </div>
                <p className="mb-1.5 italic text-[#454545]">{role.company}</p>
                <ul className="list-disc space-y-0.5 pl-4 marker:text-[#555]">
                  {role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </PortfolioSection>

      <PortfolioSection label="Education">
        <div className="grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-5 print:break-inside-avoid">
          <p className="font-semibold text-[#4b4b4b]">2019 — 2024</p>
          <div>
            <h2 className="font-display text-[1.2rem] font-semibold leading-tight">Bina Nusantara (BINUS) University</h2>
            <p>Master of Informatics (2024) · Bachelor of Informatics (2019)</p>
          </div>
        </div>
      </PortfolioSection>

      <PortfolioSection label="Core capabilities">
        <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[150px_1fr]">
          {skills.map(([term, description]) => (
            <div key={term} className="contents">
              <dt className="font-bold uppercase tracking-[0.08em] text-[#414141]">{term}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </PortfolioSection>
    </main>
  );
}

function PortfolioPhoto() {
  const [failed, setFailed] = useState(false);
  const image = useRef(null);

  useEffect(() => {
    if (image.current?.complete && image.current.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div className="relative h-[132px] w-[104px] overflow-hidden border border-[#3d3d3d] bg-[#f2f2ef] print:h-[120px] print:w-[94px]" aria-label="Portrait of Kristian Handoko Wijaya">
      {!failed && (
        <img
          src={`${import.meta.env.BASE_URL}photo/kristian-640.jpg`}
          alt="Portrait of Kristian Handoko Wijaya"
          ref={image}
          width="208"
          height="264"
          onError={() => setFailed(true)}
          className="size-full object-cover object-[center_top]"
        />
      )}
      {failed && (
        <span className="flex size-full items-center justify-center font-display text-3xl font-semibold tracking-tight text-[#444]" aria-hidden="true">KH</span>
      )}
    </div>
  );
}

function PortfolioSection({ label, children }) {
  return (
    <section className="border-b border-[#3d3d3d] py-6 last:border-b-0 print:py-4">
      <h2 className="mb-4 font-serif text-[0.85rem] font-bold uppercase tracking-[0.18em]">{label}</h2>
      {children}
    </section>
  );
}
