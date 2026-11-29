import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Then and now as two frames on a strip of film. */
export function CompareFilmstrip({ story }: TemplateProps) {
  const c = story.compare;
  const holes = <div className="flex justify-between px-3 py-2" aria-hidden>{Array.from({ length: 24 }).map((_, i) => <span key={i} className="h-3 w-4 rounded-[2px] bg-white/80" />)}</div>;
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-5xl bg-ink">
        {holes}
        <div className="grid grid-cols-2 gap-3 px-3">
          {[c.then, c.now].map((s) =>
          <figure key={s.year}>
              <img src={s.image} alt={s.caption} className="h-[300px] w-full object-cover" />
              <figcaption className="py-2 font-mono text-xs text-tc-sun">{s.year} · <span className="text-bone/70">{s.caption}</span></figcaption>
            </figure>
          )}
        </div>
        {holes}
      </div>
    </section>);

}