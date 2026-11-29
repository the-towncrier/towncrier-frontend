import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Toggle between the original words and what they mean. */
export function QuotePlain({ story }: TemplateProps) {
  const q = story.quote;
  const [plain, setPlain] = useState(false);
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div role="tablist" aria-label="Quote view" className="inline-flex rounded-full bg-white/15 p-1">
        {[['Original', false], ['What it means', true]].map(([label, v]) =>
        <button key={String(label)} type="button" role="tab" aria-selected={plain === v} onClick={() => setPlain(v as boolean)} className={`h-10 rounded-full px-5 text-sm font-bold transition-colors duration-150 ${plain === v ? 'bg-white text-crier' : 'text-white'}`}>{label as string}</button>
        )}
      </div>
      <p role="tabpanel" className={`mt-8 max-w-4xl leading-tight ${plain ? 'font-tight text-3xl font-bold md:text-4xl' : 'font-serif text-4xl italic md:text-6xl'}`}>{plain ? q.note : `“${q.text}”`}</p>
      <p className="mt-6 font-mono text-xs text-criersoft">{q.by}</p>
    </section>);

}