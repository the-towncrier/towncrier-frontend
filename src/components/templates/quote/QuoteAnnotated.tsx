import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The quote with a hand-drawn underline and a marker note in the margin. */
export function QuoteAnnotated({ story }: TemplateProps) {
  const q = story.quote;
  const words = q.text.split(' ');
  const cut = Math.max(3, Math.floor(words.length / 3));
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_260px]">
        <blockquote className="font-serif text-3xl leading-[1.35] md:text-5xl">
          “<span className="underline decoration-tc-sun decoration-[10px] underline-offset-[6px]">{words.slice(0, cut).join(' ')}</span> {words.slice(cut).join(' ')}”
        </blockquote>
        <aside className="self-end">
          <p className="font-marker text-2xl leading-snug text-crier">← who said it: {q.by}</p>
          <p className="mt-2 font-mono text-xs text-stone">{q.note}</p>
        </aside>
      </div>
    </section>);

}