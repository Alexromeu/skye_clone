import { Eyebrow, Reveal, Section } from './ui.jsx';

export const EFFECTIVE_DATE = 'December 2, 2026';

/** Shared layout for the Privacy Policy and Terms pages. */
export default function LegalPage({ title, intro, children }) {
  return (
    <>
      <Section theme="white-bold">
        <Reveal className="container narrow">
          <Eyebrow>Legal</Eyebrow>
          <h1>{title}</h1>
          <p className="legal-date">Effective {EFFECTIVE_DATE}</p>
          {intro}
        </Reveal>
      </Section>
      <Section theme="white">
        <div className="container narrow legal">{children}</div>
      </Section>
    </>
  );
}
