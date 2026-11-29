import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A word cloud of mixed sizes; tap one to read it. */
export function GlossaryCloud({ story }: TemplateProps) {
  const [i, setI] = useState<number | null>(null);
  const sizes = ['text-5xl', 'text-3xl', 'text-6xl', 'text-2xl', 'text-4xl'];
  return (
    <section className="w-full bg-crierdeep px-6 py-16 text-center md:py-20">
      <div className="mx-auto flex max-w-4xl flex-wrap items-baseline justify-center gap-x-6 gap-y-3">
        {story.terms.map((t, k) =>
        <button key={t.term} type="button" onClick={() => setI(k)} aria-pressed={i === k} className={`font-anton uppercase transition-colors duration-150 ${sizes[k % sizes.length]} ${i === k ? 'text-tc-sun' : 'text-criersoft hover:text-white'}`}>{t.term}</button>
        )}
      </div>
      <p className="mx-auto mt-10 min-h-[3em] max-w-xl text-lg text-white" aria-live="polite">{i !== null ? story.terms[i].meaning : 'Tap a word.'}</p>
    </section>);

}