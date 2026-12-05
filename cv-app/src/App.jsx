import Hero from './components/Hero.jsx';
import {
  BulletList, Card, Eyebrow, Section, SectionHead, TermList, Timeline, TimelineItem,
} from './components/ui.jsx';
import {
  cases, education, experience, hardSkills, managementFocus, nav, scope, snapshot, softSkills,
} from './data.js';

const h3 = 'mb-3 font-display text-xl font-semibold leading-snug';
const eyebrowH = 'mb-2.5 text-xs font-bold uppercase tracking-[0.12em] text-accent';

export default function App() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur print:hidden">
        <div className="mx-auto flex h-[52px] max-w-[1040px] items-center justify-between gap-4 px-5 sm:h-14">
          <a href="#top" className="hidden whitespace-nowrap font-display text-lg font-semibold text-ink no-underline sm:block">
            Kristian H. Wijaya
          </a>
          <nav aria-label="Sections" className="flex gap-1 overflow-x-auto [scrollbar-width:none]">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold text-muted no-underline hover:bg-tint hover:text-accent">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[1040px] px-5">
        <Hero />

        <Section id="snapshot">
          <div className="grid grid-cols-1 gap-4 min-[421px]:grid-cols-2 lg:grid-cols-4">
            {snapshot.map(([big, small]) => (
              <Card key={big}>
                <strong className="block font-display text-[1.7rem] font-medium leading-tight text-accent">{big}</strong>
                <span className="text-sm text-muted">{small}</span>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="management">
          <SectionHead
            eyebrow="Engineering Manager"
            title="How I help a team deliver"
            lede="A practical operating system for people growth, delivery health, business alignment and engineering quality."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {managementFocus.map((item) => (
              <Card as="article" key={item.title}>
                <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.12em] text-accent">{item.eyebrow}</p>
                <h3 className={h3}>{item.title}</h3>
                <p className="text-[15px]">{item.text}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="cases">
          <SectionHead eyebrow="Selected impact" title="High-impact delivery"
            lede="Three programs that show the breadth of my work across commerce, platforms and internal tools." />
          <div className="grid gap-4 md:grid-cols-3">
            {cases.map((c) => (
              <Card as="article" key={c.title}>
                <h3 className={h3}>{c.title}</h3>
                <p className="text-[15px]">{c.impact}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="skillset">
          <SectionHead eyebrow="Engineering Manager skillset" title="Hard skills and soft skills, as mechanisms"
            lede="The practical systems and people skills I use to help a team deliver well." />
          <div className="grid gap-4 md:grid-cols-2">
            <Card><h3 className={eyebrowH}>Hard skills</h3><TermList items={hardSkills} /></Card>
            <Card><h3 className={eyebrowH}>Soft skills</h3><TermList items={softSkills} /></Card>
          </div>
        </Section>

        <Section id="experience">
          <SectionHead eyebrow="Experience" title="Eight years in retail technology"
            lede="PT Omni Digitama Internusa (Kawan Lama Internusa), from 2018 to the present." />
          <Timeline>
            {experience.map((e) => (
              <TimelineItem key={e.when}>
                <Card>
                  <p className="text-[13px] font-bold tracking-wide text-accent">{e.when}</p>
                  <h3 className="font-display text-[1.3rem] font-semibold leading-snug">{e.role}</h3>
                  <p className="mb-3 text-sm text-muted">{e.org}</p>
                  <BulletList items={e.items} />
                </Card>
              </TimelineItem>
            ))}
          </Timeline>
        </Section>

        <Section id="scope">
          <SectionHead eyebrow="Technical scope" title="Tools I have worked with"
            lede="Grouped by area, with no ratings. The experience section shows where each was used." />
          <div className="grid gap-4 lg:grid-cols-3">
            {scope.map(([group, tags]) => (
              <Card key={group}>
                <h3 className={eyebrowH}>{group}</h3>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {tags.map((t) => (
                    <li key={t} className="rounded-full border border-[#cfe1db] bg-tint px-3 py-1 text-sm font-medium text-accent">{t}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="education">
          <SectionHead eyebrow="Education" title="Bina Nusantara (BINUS) University" />
          <div className="mt-5">
            <Timeline>
              {education.map(([year, degree]) => (
                <TimelineItem key={year}>
                  <Card className="py-4.5">
                    <p className="text-[13px] font-bold tracking-wide text-accent">{year}</p>
                    <h3 className="font-display text-lg font-semibold">{degree}</h3>
                    <p className="text-sm text-muted">Bina Nusantara (BINUS) University</p>
                  </Card>
                </TimelineItem>
              ))}
            </Timeline>
          </div>
        </Section>
      </main>

      <footer className="px-5 pt-11 pb-14 text-center text-sm text-muted print:hidden">
        Kristian Handoko Wijaya · Bekasi, West Java
      </footer>
    </>
  );
}
