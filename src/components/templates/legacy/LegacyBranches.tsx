import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A root and its branches: the story at the trunk, effects as limbs. */
export function LegacyBranches({ story }: TemplateProps) {
  const n = story.legacy.length;
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="text-center font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">What grew from it</h2>
      <div className="relative mx-auto mt-10 max-w-5xl">
        <ul className="grid gap-4" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(160px, 1fr))` }}>
          {story.legacy.map((l) =>
          <li key={l.title} className="rounded-[20px] bg-white p-5 text-center shadow-[0_8px_24px_rgba(31,60,136,0.08)]">
              <p className="font-tight text-lg font-bold text-crier">{l.title}</p>
              <p className="mt-1 text-sm text-stone">{l.body}</p>
            </li>
          )}
        </ul>
        <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="hidden h-24 w-full md:block" aria-hidden>
          {story.legacy.map((_, i) => {
            const x = (i + 0.5) / n * 100;
            return <path key={i} d={`M50 30 C 50 12, ${x} 18, ${x} 0`} fill="none" stroke="#1f3c88" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 3 }} />;
          })}
        </svg>
        <div className="mx-auto mt-4 w-fit md:mt-0 rounded-full bg-crier px-6 py-3 font-anton text-2xl uppercase text-white">{story.short} · {story.year}</div>
      </div>
    </section>);

}