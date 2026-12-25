import { useEffect, useRef, useState } from 'react';
import { Card, Eyebrow } from './ui.jsx';
import { EMAIL, GITHUB, LINKEDIN, PHONE_HREF, PHONE_LABEL } from '../data.js';

const btn =
  'inline-flex items-center gap-1.5 rounded-full border border-accent px-4 py-2.5 text-sm font-semibold cursor-pointer no-underline transition hover:brightness-110';
const primary = `${btn} bg-accent text-white`;
const ghost = `${btn} bg-transparent text-accent hover:bg-tint hover:brightness-100`;

export default function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const [copied, setCopied] = useState('');
  const img = useRef(null);

  // The image may fail before React hydrates, so check it once on mount.
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setPhotoFailed(true);
  }, []);

  const flash = (msg) => {
    setCopied(msg);
    setTimeout(() => setCopied(''), 2000);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      flash('Email copied');
    } catch {
      flash(EMAIL);
    }
  };

  return (
    <Card className="mt-7 grid items-center gap-8 p-6 sm:p-9 min-[721px]:grid-cols-[1fr_260px] print:mt-0 print:grid-cols-[1fr_200px] print:gap-6 print:p-6">
      <div className="min-[721px]:order-1 order-2 print:order-1">
        <Eyebrow>Software Engineering Manager · Retail Commerce Platform</Eyebrow>
        <h1 className="mb-1.5 font-display text-[clamp(2.2rem,5vw,3.4rem)] font-medium leading-[1.05] tracking-tight">
          Kristian Handoko Wijaya
        </h1>
        <p className="mb-4 font-semibold text-accent">
          Multi-brand retail technology · PT Omni Digitama Internusa (Kawan Lama Internusa)
        </p>
        <p className="mb-5 max-w-[60ch]">
          Software Engineering Manager with 8 years in multi-brand retail technology. I lead a team of 5 Engineers and
          2 QA across B2C and B2B commerce, microservices delivery, platform reliability and engineering quality.
        </p>
        <ul className="mb-5 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-sm text-muted">
          <li>Bekasi, West Java</li>
          <li><a className="border-b border-line text-ink no-underline hover:border-accent hover:text-accent" href={PHONE_HREF}>{PHONE_LABEL}</a></li>
          <li><a className="border-b border-line text-ink no-underline hover:border-accent hover:text-accent" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          <li><a className="border-b border-line text-ink no-underline hover:border-accent hover:text-accent" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a className="border-b border-line text-ink no-underline hover:border-accent hover:text-accent" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a></li>
        </ul>
        <div className="flex flex-wrap gap-2.5 print:hidden">
          <a className={primary} href="#impact">View impact</a>
          <a className={ghost} href="/portfolio.html">Formal resume</a>
          <button type="button" className={ghost} onClick={copyEmail}>Copy Email</button>
          <a className={ghost} href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className={ghost} href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className={ghost} href={PHONE_HREF}>Call</a>
        </div>
      </div>

      <div className="order-1 mx-auto w-full max-w-[200px] min-[721px]:order-2 min-[721px]:max-w-none print:order-2 print:max-w-none">
        <div className="relative aspect-square overflow-hidden rounded-[20px] border border-line bg-tint">
          {photoFailed ? (
            <div className="absolute inset-0 flex items-center justify-center font-display text-7xl font-medium text-accent" aria-label="Initials KH" role="img">
              KH
            </div>
          ) : (
            <img
              ref={img}
              src={`${import.meta.env.BASE_URL}photo/kristian-640.jpg`}
              alt="Portrait of Kristian Handoko Wijaya"
              width="520"
              height="520"
              fetchPriority="high"
              decoding="async"
              onError={() => setPhotoFailed(true)}
              className="size-full object-cover object-[center_top]"
            />
          )}
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-ink px-4.5 py-2.5 text-sm text-white transition print:hidden ${copied ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
      >
        {copied}
      </div>
    </Card>
  );
}
