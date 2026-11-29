import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Read the meaning, type the word. Checks as you go. */
export function GlossaryTypeIt({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const [v, setV] = useState('');
  const t = story.terms[i % story.terms.length];
  const ok = v.trim().toLowerCase() === t.term.toLowerCase();
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="font-mono text-xs text-crier">Which word means…</p>
      <p className="mt-3 max-w-3xl font-tight text-3xl font-bold leading-snug tracking-[-0.03em]">{t.meaning}</p>
      <p className="mt-2 text-stone">Starts with “{t.term.charAt(0)}”, {t.term.length} letters</p>
      <label className="sr-only" htmlFor={`type-${story.id}`}>Your answer</label>
      <input id={`type-${story.id}`} value={v} onChange={(e) => setV(e.target.value)} className={`mt-6 h-16 w-full max-w-md rounded-[18px] border-2 px-5 font-anton text-3xl uppercase outline-none ${ok ? 'border-crier bg-crierlight text-crier' : 'border-hair focus:border-crier'}`} />
      {ok && <div className="mt-4 flex items-center gap-4"><p className="font-tight text-xl font-bold text-crier">Correct!</p><button type="button" onClick={() => {setV('');setI((x) => x + 1);}} className="h-11 rounded-full bg-crier px-5 font-tight font-bold text-white">Next</button></div>}
    </section>);

}