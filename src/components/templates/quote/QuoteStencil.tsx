import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Outlined display type with one solid word. */
export function QuoteStencil({ story }: TemplateProps) {
  const q = story.quote;
  const words = q.text.split(' ');
  const key = words.reduce((a, w, i) => w.length > words[a].length ? i : a, 0);
  return (
    <section className="w-full bg-crierdeep px-6 py-20 md:px-14">
      <p className="max-w-6xl font-anton text-5xl uppercase leading-[1] md:text-8xl">
        {words.map((w, i) => <span key={i} className={i === key ? 'text-tc-sun' : 'text-transparent [-webkit-text-stroke:1.5px_#9db4f0]'}>{w} </span>)}
      </p>
      <p className="mt-8 font-mono text-xs text-criersoft">{q.by} · {q.note}</p>
    </section>);

}