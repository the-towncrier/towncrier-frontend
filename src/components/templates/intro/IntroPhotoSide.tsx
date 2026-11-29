import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Summary beside a tall photo with caption. */
export function IntroPhotoSide({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <section className="grid w-full gap-10 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <figure className="md:col-span-5">
        <img src={p?.src ?? story.image} alt={p?.caption ?? story.imageAlt} className="h-[420px] w-full rounded-[24px] object-cover" />
        <figcaption className="mt-2 text-sm text-stone">{p?.caption}</figcaption>
      </figure>
      <div className="self-center md:col-span-7">
        <p className="font-mono text-xs text-crier">{story.kicker}</p>
        <h2 className="mt-3 font-tight text-4xl font-extrabold leading-tight tracking-[-0.05em]">{story.hook}</h2>
        <p className="mt-5 text-lg leading-relaxed text-stone">{story.summary}</p>
      </div>
    </section>);

}