import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A report card of impact with filled-in strength bars. */
export function LegacyScorecard({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-3xl rounded-[24px] bg-white p-6 md:p-10">
        <p className="flex justify-between border-b-2 border-ink pb-3 font-mono text-xs text-ink"><span>IMPACT REPORT</span><span>{story.short}</span></p>
        <ul className="mt-4 divide-y divide-hair">
          {story.legacy.map((l, i) => {
            const level = 5 - i % 3;
            return (
              <li key={l.title} className="grid gap-3 py-5 md:grid-cols-[1fr_140px]">
                <div><p className="font-tight text-lg font-bold text-ink">{l.title}</p><p className="text-sm text-stone">{l.body}</p></div>
                <div className="flex items-center gap-1 self-center" aria-label={`Impact ${level} of 5`}>{[1, 2, 3, 4, 5].map((n) => <span key={n} className={`h-3 flex-1 rounded-full ${n <= level ? 'bg-crier' : 'bg-hair'}`} />)}</div>
              </li>);

          })}
        </ul>
        <p className="mt-4 font-mono text-[10px] text-stone">Impact levels are an editorial estimate.</p>
      </div>
    </section>);

}