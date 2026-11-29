import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The quote as a telegram strip: uppercase, STOP between sentences. */
export function QuoteTelegram({ story }: TemplateProps) {
  const q = story.quote;
  const text = q.text.toUpperCase().replace(/[.!?]+(\s|$)/g, ' STOP ').replace(/\s+/g, ' ').trim();
  return (
    <section className="flex w-full justify-center bg-crierlight px-6 py-16 md:py-20">
      <div className="w-full max-w-3xl bg-white p-6 shadow-[0_20px_40px_rgba(31,60,136,0.2)] md:p-10">
        <div className="flex justify-between border-b-2 border-crier pb-2 font-mono text-xs text-crier"><span>TOWNCRIER TELEGRAPH</span><span>{story.year}</span></div>
        <p className="mt-6 bg-white px-4 py-3 font-mono text-lg leading-relaxed text-ink md:text-xl">{text}{text.endsWith('STOP') ? '' : ' STOP'}</p>
        <p className="mt-4 text-right font-mono text-xs text-ink/70">FROM: {q.by.toUpperCase()}</p>
      </div>
    </section>);

}