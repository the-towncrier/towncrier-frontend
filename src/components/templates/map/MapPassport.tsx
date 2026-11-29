import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A passport page collecting a stamp for every place. */
export function MapPassport({ story }: TemplateProps) {
  const shapes = ['rounded-full', 'rounded-[12px]', 'rounded-[40%_60%_55%_45%]'];
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-4xl rounded-[18px] bg-white p-6 md:p-10">
        <div className="flex justify-between border-b border-ink/20 pb-3 font-mono text-xs text-ink/60"><span>VISAS · {story.short.toUpperCase()}</span><span>{story.period}</span></div>
        <ul className="mt-6 flex flex-wrap justify-center gap-6">
          {story.places.map((p, i) =>
          <li key={p.name} className={`flex h-36 w-36 flex-col items-center justify-center border-[3px] border-crier p-3 text-center text-crier ${shapes[i % shapes.length]}`} style={{ transform: `rotate(${[-8, 6, -4, 10, -6][i % 5]}deg)` }}>
              <span className="font-mono text-[9px]">ENTRY · {String(i + 1).padStart(2, '0')}</span>
              <span className="font-anton text-2xl uppercase leading-none">{p.name}</span>
              <span className="mt-1 text-[10px] leading-tight">{p.note}</span>
            </li>
          )}
        </ul>
      </div>
    </section>);

}