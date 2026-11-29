import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The legacy written as a short letter to today's reader. */
export function LegacyLetter({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 md:py-20">
      <article className="mx-auto max-w-2xl rounded-[8px] bg-white p-8 text-ink shadow-[0_30px_60px_rgba(15,19,28,0.25)] md:p-12">
        <p className="font-mono text-xs text-stone">{story.place} · from {story.period} to today</p>
        <p className="mt-6 font-serif text-3xl italic">Dear reader,</p>
        <div className="mt-4 space-y-4 text-lg leading-relaxed">
          <p>You might think the story of {story.short} ended long ago. It didn’t. Here is what it left behind:</p>
          {story.legacy.map((l) => <p key={l.title}><strong className="font-tight text-crier">{l.title}.</strong> {l.body}</p>)}
        </div>
        <p className="mt-8 font-serif text-2xl italic">Yours, across the years</p>
      </article>
    </section>);

}