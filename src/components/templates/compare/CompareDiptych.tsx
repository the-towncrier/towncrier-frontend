import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Editorial diptych: one tall, one wide, a sentence linking them. */
export function CompareDiptych({ story }: TemplateProps) {
  const c = story.compare;
  return (
    <section className="w-full bg-canvas px-6 py-16 text-ink md:px-14 md:py-24">
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <figure className="md:col-span-5">
          <img src={c.then.image} alt={c.then.caption} className="h-[460px] w-full object-cover" />
          <figcaption className="mt-2 font-mono text-xs">{c.then.year} — {c.then.caption}</figcaption>
        </figure>
        <div className="md:col-span-7">
          <p className="font-serif text-4xl leading-[1.05] md:text-6xl">
            {c.then.year} to {c.now.year}: <span className="italic text-crier">{c.subject}.</span>
          </p>
          <figure className="mt-8">
            <img src={c.now.image} alt={c.now.caption} className="h-[280px] w-full object-cover" />
            <figcaption className="mt-2 font-mono text-xs">{c.now.year} — {c.now.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>);

}