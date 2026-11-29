import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Two numbers face off; the rest follow underneath. */
export function StatsVersus({ story }: TemplateProps) {
  const [a, b, ...rest] = story.stats;
  return (
    <section className="w-full bg-white text-ink">
      <div className="relative grid md:grid-cols-2">
        <div className="bg-crier px-6 py-14 text-white md:px-14"><p className="font-anton text-8xl leading-none">{a.value}</p><p className="mt-3 max-w-xs text-white/85">{a.label}</p></div>
        {b && <div className="bg-crierlight px-6 py-14 md:px-14 md:text-right"><p className="font-anton text-8xl leading-none text-crier">{b.value}</p><p className="mt-3 max-w-xs text-stone md:ml-auto">{b.label}</p></div>}
        {b && <span className="absolute left-1/2 top-1/2 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-tc-sun font-anton text-2xl md:flex">VS</span>}
      </div>
      {rest.length > 0 &&
      <div className="flex flex-wrap gap-x-12 gap-y-4 px-6 py-8 md:px-14">
          {rest.map((s) => <p key={s.label}><span className="font-anton text-3xl text-crier">{s.value}</span> <span className="text-sm text-stone">{s.label}</span></p>)}
        </div>
      }
    </section>);

}