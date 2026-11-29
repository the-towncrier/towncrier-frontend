import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { portraitOr } from '../../../utils/placeholderImage';

/** Each person on a commemorative postage stamp. */
export function PeopleStamps({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-serif text-4xl italic text-crier md:text-5xl">Commemorative issue</h2>
      <ul className="mt-10 flex flex-wrap gap-6">
        {story.people.map((p, i) =>
        <li key={p.name} className="w-[200px] bg-white p-2 shadow-[0_10px_24px_rgba(15,19,28,0.15)]" style={{ transform: `rotate(${[-2, 1.5, -1, 2.5][i % 4]}deg)`, maskImage: 'radial-gradient(circle at 6px 6px, transparent 4px, #000 4.5px)', maskSize: '12px 12px', maskPosition: '-6px -6px' }}>
            <div className="flex h-[240px] flex-col bg-crier p-4 text-white">
              <div className="flex justify-between font-mono text-[10px] text-criersoft"><span>{story.year}</span><span>₦{(i + 1) * 50}</span></div>
              <img src={portraitOr(p.image)} alt={p.name} className="mt-3 h-24 w-full object-cover" />
              <p className="mt-auto font-anton text-xl uppercase leading-tight">{p.name}</p>
              <p className="text-[11px] text-criersoft">{p.role}</p>
            </div>
          </li>
        )}
      </ul>
      <p className="mt-6 font-mono text-[11px] text-stone">Illustrative stamps, not real issues.</p>
    </section>);

}