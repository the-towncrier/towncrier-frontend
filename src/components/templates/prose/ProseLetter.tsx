import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The narrative as a handwritten-style letter to the reader. */
export function ProseLetter({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 md:py-20">
      <article className="mx-auto max-w-2xl rotate-[0.5deg] bg-white px-8 py-10 text-ink shadow-[0_30px_60px_rgba(0,0,0,0.3)] md:px-12">
        <p className="text-right font-mono text-xs text-stone">{story.place}, {story.period}</p>
        <p className="mt-6 font-serif text-2xl italic">Dear reader,</p>
        <div className="mt-4 space-y-4 font-serif text-xl leading-relaxed">{story.body.map((p, i) => <p key={i}>{p}</p>)}</div>
        <p className="mt-8 font-serif text-xl italic">Yours, from the town square,</p>
        <p className="font-marker text-3xl text-crier">Gangan</p>
      </article>
    </section>);

}