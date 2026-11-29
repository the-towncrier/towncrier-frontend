import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Big Q, big A. The hook as a question, the reveal as the answer. */
export function FactsQA({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <ul className="space-y-10">
        {story.facts.map((f) =>
        <li key={f.hook} className="grid gap-4 md:grid-cols-2">
            <div className="flex gap-4"><span className="font-anton text-5xl leading-none text-crier">Q</span><p className="font-tight text-2xl font-bold leading-snug">{f.hook.replace(/[.!]$/, '')}?</p></div>
            <div className="flex gap-4 rounded-[20px] bg-crierlight p-5"><span className="font-anton text-5xl leading-none text-tc-tomato">A</span><p className="text-lg">{f.reveal}</p></div>
          </li>
        )}
      </ul>
    </section>);

}