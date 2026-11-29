import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** An archive print with catalogue number and red stamp. */
export function ImageStampedArchive({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <figure className="relative mx-auto max-w-3xl bg-white p-5 shadow-[0_20px_40px_rgba(31,60,136,0.15)]">
        <img src={p.src} alt={p.caption} className="h-[440px] w-full object-cover sepia-[.25]" />
        <span className="absolute right-10 top-10 -rotate-12 border-[3px] border-tc-tomato px-3 py-1 font-anton text-2xl uppercase text-tc-tomato">Archive</span>
        <figcaption className="mt-4 flex justify-between gap-4 font-mono text-xs text-ink">
          <span>{p.caption}</span><span className="shrink-0 text-stone">CAT. {story.id.slice(0, 4).toUpperCase()}-001</span>
        </figcaption>
      </figure>
    </section>);

}