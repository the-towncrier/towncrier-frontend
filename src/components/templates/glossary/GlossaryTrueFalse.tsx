import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** "Does this word mean…?" True or false for each term. */
export function GlossaryTrueFalse({ story }: TemplateProps) {
  const rounds = useMemo(() => story.terms.map((t, i) => {
    const real = i % 2 === 0 || story.terms.length < 2;
    return { term: t.term, meaning: real ? t.meaning : story.terms[(i + 1) % story.terms.length].meaning, real, truth: t.meaning };
  }), [story.terms]);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">True or false?</h2>
      <ul className="mt-8 space-y-3">
        {rounds.map((r, i) => {
          const a = answers[i];
          const done = a !== undefined;
          return (
            <li key={r.term} className="rounded-[20px] bg-crierlight p-5">
              <p className="text-lg"><span className="font-tight font-bold text-crier">{r.term}</span> means: {r.meaning}</p>
              {done ?
              <p className="mt-3 text-sm"><span className={`font-bold ${a === r.real ? 'text-crier' : 'text-[#c8331a]'}`}>{a === r.real ? 'Right.' : 'Not quite.'}</span> {!r.real && `It actually means: ${r.truth}`}</p> :

              <div className="mt-3 flex gap-2">
                  {[true, false].map((v) => <button key={String(v)} type="button" onClick={() => setAnswers((o) => ({ ...o, [i]: v }))} className="h-10 rounded-full bg-white px-5 font-tight text-sm font-bold text-crier hover:bg-crier hover:text-white">{v ? 'True' : 'False'}</button>)}
                </div>
              }
            </li>);

        })}
      </ul>
    </section>);

}