import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The best fact huge; the others listed small beneath. */
export function FactsBigOne({ story }: TemplateProps) {
  const [lead, ...rest] = story.facts;
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <p className="font-mono text-xs text-tc-sun">The wildest fact</p>
      <p className="mt-4 max-w-5xl font-tight text-4xl font-extrabold leading-[1.05] tracking-[-0.05em] md:text-7xl">{lead.hook}</p>
      <p className="mt-4 max-w-2xl text-xl text-white/85">{lead.reveal}</p>
      <ul className="mt-12 grid gap-6 border-t border-white/20 pt-6 md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
        {rest.map((f) => <li key={f.hook}><p className="font-tight font-bold">{f.hook}</p><p className="mt-1 text-sm text-white/70">{f.reveal}</p></li>)}
      </ul>
    </section>);

}