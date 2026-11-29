import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A taped polaroid beside the title. Warm and personal. */
export function HeroPolaroid({ story }: TemplateProps) {
  return (
    <section className="grid w-full items-center gap-12 bg-crierlight px-6 py-16 md:grid-cols-12 md:px-14 md:py-24">
      <div className="md:col-span-7">
        <p className="font-marker text-2xl text-crier">{story.period}</p>
        <h1 className="mt-3 font-tight text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] text-ink md:text-7xl">{story.title}</h1>
        <p className="mt-6 max-w-lg text-lg text-stone">{story.hook}</p>
      </div>
      <figure className="relative mx-auto w-full max-w-[360px] rotate-3 bg-white p-4 pb-6 shadow-[0_30px_60px_rgba(31,60,136,0.25)] md:col-span-5">
        <span className="absolute -top-4 left-1/2 h-8 w-28 -translate-x-1/2 -rotate-2 bg-tc-sun/85" aria-hidden />
        <img src={story.image} alt={story.imageAlt} className="aspect-square w-full object-cover" />
        <figcaption className="mt-4 font-marker text-xl text-ink">{story.place}</figcaption>
      </figure>
    </section>);

}