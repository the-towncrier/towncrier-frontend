import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** Gangan explains what changed as you switch years. */
export function CompareGangan({ story }: TemplateProps) {
  const c = story.compare;
  const [now, setNow] = useState(false);
  const s = now ? c.now : c.then;
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="relative h-[440px] overflow-hidden rounded-[28px]">
        <img src={s.image} alt={s.caption} className="h-full w-full object-cover" />
        <div className="absolute right-4 top-4 inline-flex rounded-full bg-white p-1">
          {[c.then, c.now].map((x, k) => <button key={x.year} type="button" onClick={() => setNow(k === 1)} aria-pressed={now === (k === 1)} className={`h-10 rounded-full px-4 font-mono text-sm ${now === (k === 1) ? 'bg-crier text-white' : 'text-crier'}`}>{x.year}</button>)}
        </div>
      </div>
      <div className="-mt-10 flex items-end gap-3 pl-6">
        <Gangan mood={now ? 'excited' : 'curious'} size={96} trackCursor={false} label="" />
        <p className="mb-3 max-w-lg rounded-[22px] rounded-bl-[6px] bg-white p-4 font-tight font-semibold text-ink shadow-sm">{now ? `Today: ${s.caption}` : `Back in ${s.year}: ${s.caption}`}</p>
      </div>
    </section>);

}