import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The first sentence of each paragraph in bold blue, for skimmers. */
export function ProseKeySentence({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-20">
      <div className="mx-auto max-w-2xl space-y-6 text-lg leading-[1.75]">
        {story.body.map((p, i) => {
          const m = p.match(/^(.*?[.!?])(\s.*)?$/s);
          return <p key={i}><strong className="font-tight font-bold text-crier">{m?.[1] ?? p}</strong>{m?.[2] ?? ''}</p>;
        })}
      </div>
    </section>);

}