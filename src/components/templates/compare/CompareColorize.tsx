import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Then in grey, now in colour; press and hold either to swap the treatment. */
export function CompareColorize({ story }: TemplateProps) {
  const c = story.compare;
  const [swap, setSwap] = useState(false);
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="grid gap-4 md:grid-cols-2" onPointerDown={() => setSwap(true)} onPointerUp={() => setSwap(false)} onPointerLeave={() => setSwap(false)}>
        {[{ s: c.then, grey: !swap }, { s: c.now, grey: swap }].map(({ s, grey }) =>
        <figure key={s.year} className="select-none">
            <img src={s.image} alt={s.caption} draggable={false} className={`h-[380px] w-full rounded-[22px] object-cover transition-[filter] duration-200 ${grey ? 'grayscale' : ''}`} />
            <figcaption className="mt-2 flex justify-between text-sm text-ink"><span className="font-anton text-2xl text-crier">{s.year}</span><span className="max-w-[70%] text-right">{s.caption}</span></figcaption>
          </figure>
        )}
      </div>
      <p className="mt-3 font-mono text-xs text-stone">Press and hold to swap</p>
    </section>);

}