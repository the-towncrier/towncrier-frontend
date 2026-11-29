import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** How many generations have passed, and what each inherited. */
export function LegacyGenerations({ story }: TemplateProps) {
  const y = parseInt(story.year.replace(/[^\d]/g, ''), 10);
  const gens = Number.isFinite(y) ? Math.max(1, Math.round((new Date().getFullYear() - y) / 25)) : null;
  const dots = Math.min(gens ?? 12, 40);
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-anton text-8xl leading-none text-crier">{gens ?? '—'}</p>
          <p className="mt-2 font-serif text-2xl italic">generations since {story.year}</p>
          <div className="mt-6 flex flex-wrap gap-1.5" aria-hidden>{Array.from({ length: dots }).map((_, i) => <span key={i} className={`h-3 w-3 rounded-full ${i === dots - 1 ? 'bg-tc-sun' : 'bg-crier'}`} />)}</div>
        </div>
        <ul className="space-y-5 md:col-span-7">{story.legacy.map((l) => <li key={l.title} className="border-t border-hair pt-4"><p className="font-tight text-xl font-bold">{l.title}</p><p className="text-stone">{l.body}</p></li>)}</ul>
      </div>
    </section>);

}