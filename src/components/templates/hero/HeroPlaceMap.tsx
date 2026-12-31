import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A simple stylised map of the story's places beside the title. Not to scale. */
export function HeroPlaceMap({ story }: TemplateProps) {
  return (
    <section className="grid w-full gap-10 bg-white px-6 py-14 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-5 md:self-center">
        <p className="font-mono text-xs text-crier">{[story.kicker, story.coords].filter(Boolean).join(' · ')}</p>
        <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/75">{story.hook}</p>
      </div>
      <div className="relative h-[380px] overflow-hidden rounded-[28px] bg-crierlight md:col-span-7 md:h-[480px]">
        <svg className="absolute inset-0 h-full w-full" aria-hidden>
          {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={`${(i + 1) * 10}%`} y1="0" x2={`${(i + 1) * 10}%`} y2="100%" stroke="#c9d6f5" />)}
          {Array.from({ length: 9 }).map((_, i) => <line key={`h${i}`} x1="0" y1={`${(i + 1) * 10}%`} x2="100%" y2={`${(i + 1) * 10}%`} stroke="#c9d6f5" />)}
        </svg>
        <ul>
          {story.places.map((p, i) =>
          <li key={p.name} className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              <span className={`mx-auto block rounded-full ${i === 0 ? 'h-5 w-5 bg-crier ring-4 ring-white' : 'h-3 w-3 bg-crierdeep'}`} />
              <span className="mt-1 block whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-xs font-semibold">{p.name}</span>
            </li>
          )}
        </ul>
        <p className="absolute bottom-3 right-4 font-mono text-[10px] text-crier">Not to scale</p>
      </div>
    </section>);

}