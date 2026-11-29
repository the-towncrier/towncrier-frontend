import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A list of words on the left, the chosen definition large on the right. */
export function GlossarySplitView({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  return (
    <section className="grid w-full md:grid-cols-[320px_1fr]">
      <ul className="bg-crierdeep py-6">
        {story.terms.map((t, k) =>
        <li key={t.term}><button type="button" onClick={() => setI(k)} onMouseEnter={() => setI(k)} className={`w-full px-6 py-3 text-left font-tight text-lg font-bold transition-colors duration-150 ${k === i ? 'bg-crier text-white' : 'text-criersoft hover:text-white'}`}>{t.term}</button></li>
        )}
      </ul>
      <div className="flex flex-col justify-center bg-white p-8 md:p-14" aria-live="polite">
        <p className="font-mono text-xs text-crier">Definition</p>
        <p className="mt-2 font-serif text-5xl text-ink md:text-6xl">{story.terms[i].term}</p>
        <p className="mt-4 max-w-xl text-xl text-stone">{story.terms[i].meaning}</p>
      </div>
    </section>);

}