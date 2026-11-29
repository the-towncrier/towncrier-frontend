import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** THEN and NOW rubber-stamped across each image. */
export function CompareStamped({ story }: TemplateProps) {
  const c = story.compare;
  return (
    <section className="grid w-full gap-3 bg-ink p-3 md:grid-cols-2">
      {[{ s: c.then, label: 'Then', cls: 'border-white text-white -rotate-12' }, { s: c.now, label: 'Now', cls: 'border-tc-sun text-tc-sun rotate-6' }].map(({ s, label, cls }) =>
      <figure key={label} className="relative h-[460px] overflow-hidden">
          <img src={s.image} alt={s.caption} className="h-full w-full object-cover" />
          <span className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-[6px] px-6 py-2 font-anton text-7xl uppercase ${cls}`}>{label}</span>
          <figcaption className="absolute bottom-0 left-0 right-0 bg-ink/75 p-3 text-sm text-white">{s.year} · {s.caption}</figcaption>
        </figure>
      )}
    </section>);

}