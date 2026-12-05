export const Card = ({ className = '', children, as: Tag = 'div' }) => (
  <Tag className={`rounded-2xl border border-line bg-white p-6 print:break-inside-avoid ${className}`}>
    {children}
  </Tag>
);

export const Eyebrow = ({ children, className = '' }) => (
  <p className={`mb-1.5 text-xs font-bold uppercase tracking-[0.12em] text-accent ${className}`}>{children}</p>
);

export const SectionHead = ({ eyebrow, title, lede }) => (
  <>
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 className="font-display text-[clamp(1.6rem,3vw,2.1rem)] font-medium leading-tight tracking-tight">{title}</h2>
    {lede && <p className="mt-1.5 mb-5 max-w-[70ch] text-muted">{lede}</p>}
  </>
);

export const Section = ({ id, children }) => (
  <section id={id} className="pt-11">{children}</section>
);

export const TermList = ({ items }) => (
  <ul className="list-disc space-y-2 pl-5">
    {items.map(([term, text]) => (
      <li key={term}><strong>{term}</strong> {text}</li>
    ))}
  </ul>
);

export const BulletList = ({ items }) => (
  <ul className="list-disc space-y-2 pl-5">
    {items.map((t) => <li key={t}>{t}</li>)}
  </ul>
);

export const Timeline = ({ children }) => (
  <ol className="relative m-0 list-none p-0 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-0.5 before:bg-line">
    {children}
  </ol>
);

export const TimelineItem = ({ children }) => (
  <li className="relative mb-4 pl-9 before:absolute before:top-7 before:left-0 before:size-4 before:rounded-full before:border-[3px] before:border-accent before:bg-white print:break-inside-avoid">
    {children}
  </li>
);
