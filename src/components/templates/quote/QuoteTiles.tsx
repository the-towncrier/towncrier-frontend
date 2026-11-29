import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each word on its own tile, like letterpress blocks. */
export function QuoteTiles({ story }: TemplateProps) {
  const q = story.quote;
  const tones = ['bg-crier text-white', 'bg-white text-ink', 'bg-criersoft text-ink', 'bg-crierdeep text-white'];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <p className="flex flex-wrap gap-2" aria-label={q.text}>
        {q.text.split(' ').map((w, i) => <span key={i} aria-hidden className={`rounded-[10px] px-3 py-2 font-anton text-3xl uppercase md:text-5xl ${tones[i * 3 % tones.length]}`}>{w}</span>)}
      </p>
      <p className="mt-6 font-mono text-xs text-crier">— {q.by}</p>
    </section>);

}