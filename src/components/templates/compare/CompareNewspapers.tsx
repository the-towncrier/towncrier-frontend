import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Two front pages, one from each year. */
export function CompareNewspapers({ story }: TemplateProps) {
  const c = story.compare;
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <div className="grid gap-6 md:grid-cols-2">
        {[{ s: c.then, cls: 'bg-canvas -rotate-1' }, { s: c.now, cls: 'bg-paperwhite rotate-1' }].map(({ s, cls }) =>
        <article key={s.year} className={`p-5 text-ink shadow-[0_24px_40px_rgba(0,0,0,0.3)] ${cls}`}>
            <p className="flex justify-between border-b-2 border-ink pb-2 font-mono text-[11px]"><span>THE TOWNCRIER</span><span>{s.year}</span></p>
            <h3 className="mt-3 font-serif text-3xl leading-tight">{c.subject}</h3>
            <img src={s.image} alt={s.caption} className="mt-3 h-[220px] w-full object-cover" />
            <p className="mt-2 text-sm text-ink/75">{s.caption}</p>
          </article>
        )}
      </div>
    </section>);

}