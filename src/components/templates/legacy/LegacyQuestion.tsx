import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** "What if it never happened?" Tap to see what would be missing. */
export function LegacyQuestion({ story }: TemplateProps) {
  const [open, setOpen] = useState(false);
  return (
    <section className="w-full bg-crierdeep px-6 py-16 text-white md:px-14 md:py-20">
      <h2 className="max-w-4xl font-serif text-5xl italic leading-tight md:text-6xl">What if {story.short} had never happened?</h2>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mt-8 h-12 rounded-full bg-tc-sun px-6 font-tight font-bold text-ink">{open ? 'Put it back' : 'Take it away'}</button>
      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {story.legacy.map((l) =>
        <li key={l.title} className={`rounded-[20px] p-5 transition-[opacity,background-color] duration-300 ${open ? 'bg-white/5 opacity-40' : 'bg-crier'}`}>
            <p className={`font-tight text-xl font-bold ${open ? 'line-through' : ''}`}>{l.title}</p>
            <p className="text-sm text-white/75">{open ? 'Gone.' : l.body}</p>
          </li>
        )}
      </ul>
    </section>);

}