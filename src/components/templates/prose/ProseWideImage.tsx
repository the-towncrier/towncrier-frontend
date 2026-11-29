import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Text, then a full-bleed image breaking out of the column, then more text. */
export function ProseWideImage({ story }: TemplateProps) {
  const mid = Math.ceil(story.body.length / 2);
  const ph = story.photos[1] ?? story.photos[0];
  const col = (ps: string[]) => <div className="mx-auto max-w-2xl space-y-5 px-6 text-lg leading-[1.75] text-ink">{ps.map((p, i) => <p key={i}>{p}</p>)}</div>;
  return (
    <section className="w-full bg-white py-16 md:py-20">
      {col(story.body.slice(0, mid))}
      <figure className="my-12">
        <img src={ph?.src} alt={ph?.caption ?? ''} className="h-[460px] w-full object-cover" />
        <figcaption className="mx-auto mt-2 max-w-2xl px-6 text-sm text-stone">{ph?.caption}</figcaption>
      </figure>
      {col(story.body.slice(mid))}
    </section>);

}