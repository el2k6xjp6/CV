import { getPortfolio } from '@/data';
import { UI, type Lang } from '@/i18n';

/**
 * Plain, printer-friendly CV layout. Hidden on screen and shown only when
 * printing, so "Save as PDF" produces a clean, text-selectable (ATS-friendly) document.
 */
export function ResumePrint({ lang }: { lang: Lang }) {
  // Projects stay on the website only, keeping the PDF to two pages.
  const { name, title, location, summary, experiences, projects, skills, education, contact } = getPortfolio(lang);
  const ui = UI[lang].print;
  const demos = projects.filter((p) => p.url);

  return (
    <div className="print-page hidden print:block bg-white text-black font-sans text-[10.5pt] leading-snug">
      <header className="mb-4 border-b border-black pb-2">
        <h1 className="text-[20pt] font-bold leading-tight">{name}</h1>
        <p className="text-[11pt]">{title} · {location}</p>
        <p className="text-[9.5pt] mt-0.5">
          <a href={`mailto:${contact.email}`} className="underline">{contact.email}</a>
          {' · '}
          <a href={contact.linkedin} className="underline">{contact.linkedin.replace(/^https?:\/\//, '')}</a>
          {' · '}
          <a href={contact.github} className="underline">{contact.github.replace(/^https?:\/\//, '')}</a>
        </p>
        {demos.length > 0 && (
          <p className="text-[9.5pt] mt-0.5">
            {demos.map((p, i) => (
              <span key={p.url}>
                {i > 0 && ' · '}
                {p.title.replace(/ \(Freelance\)/, '')}:{' '}
                <a href={p.url} className="underline">{p.url!.replace(/^https?:\/\//, '')}</a>
              </span>
            ))}
          </p>
        )}
      </header>

      <PrintSection title={ui.summary}>
        <p>{summary}</p>
      </PrintSection>

      <PrintSection title={ui.experience}>
        {experiences.map((exp) => (
          <div key={exp.company + exp.period} className="mb-3 break-inside-avoid-page">
            <div className="flex justify-between gap-4">
              <span className="font-bold">{exp.role}, {exp.company}</span>
              <span className="whitespace-nowrap">{exp.period}</span>
            </div>
            <p className="italic text-[9.5pt]">{exp.location} · {exp.techStack.join(', ')}</p>
            <ul className="list-disc pl-5 mt-1 space-y-0.5">
              {exp.achievements.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        ))}
      </PrintSection>

      <PrintSection title={ui.skills}>
        <ul className="space-y-0.5">
          {skills.map((s) => (
            <li key={s.category}>
              <span className="font-bold">{s.category}:</span> {s.items.map((i) => i.name).join(', ')}
            </li>
          ))}
        </ul>
      </PrintSection>

      <PrintSection title={ui.education}>
        {education.map((e) => (
          <div key={e.institution} className="flex justify-between gap-4">
            <span><span className="font-bold">{e.degree}</span>, {e.institution}</span>
            <span className="whitespace-nowrap">{e.period}</span>
          </div>
        ))}
      </PrintSection>
    </div>
  );
}

function PrintSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-4">
      <h2 className="text-[11.5pt] font-bold uppercase tracking-wide border-b border-gray-400 mb-1.5 break-after-avoid">
        {title}
      </h2>
      {children}
    </section>
  );
}
