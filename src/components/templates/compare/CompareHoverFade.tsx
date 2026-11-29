import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Hover or focus to fade from present to past. */
export function CompareHoverFade({ story }: TemplateProps) {
  const c = story.compare;
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div tabIndex={0} className="group relative h-[480px] overflow-hidden rounded-[24px] focus:outline-none focus-visible:ring-4 focus-visible:ring-crier">
        <img src={c.now.image} alt={c.now.caption} className="absolute inset-0 h-full w-full object-cover" />
        <img src={c.then.image} alt={c.then.caption} className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100" />
        <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-1.5 font-mono text-xs"><span className="group-hover:hidden group-focus:hidden">{c.now.year} · hover for {c.then.year}</span><span className="hidden group-hover:inline group-focus:inline">{c.then.year}</span></span>
      </div>
      <p className="mt-4 font-serif text-2xl italic">{c.subject}</p>
    </section>);

}