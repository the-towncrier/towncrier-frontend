import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The chapters fanned out as cards, each with its picture. A preview of what's inside. */
export function HeroCardFan({ story }: TemplateProps) {
  const cards = story.chapters.slice(0, 4);
  const mid = (cards.length - 1) / 2;
  return (
    <section className="w-full overflow-hidden bg-crier px-6 py-14 text-white md:px-14 md:py-20">
      <div className="text-center">
        <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
        <h1 className="mx-auto mt-4 max-w-4xl font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/85">{story.hook}</p>
      </div>
      <ul className="mt-12 flex justify-center" aria-label="Chapters">
        {cards.map((c, i) =>
        <li key={c.title} className="-mx-6 w-[180px] shrink-0 rounded-[18px] bg-white p-2 text-ink shadow-[0_20px_40px_rgba(15,19,28,0.25)] md:-mx-4 md:w-[220px]" style={{ transform: `rotate(${(i - mid) * 7}deg) translateY(${Math.abs(i - mid) * 14}px)` }}>
            <img src={story.photos[i % story.photos.length].src} alt="" className="aspect-[4/3] w-full rounded-[12px] object-cover" />
            <p className="px-2 py-3 font-tight text-sm font-bold leading-snug">{c.title}</p>
          </li>
        )}
      </ul>
    </section>);

}