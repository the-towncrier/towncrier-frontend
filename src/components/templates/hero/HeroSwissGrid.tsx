import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A strict Swiss grid: hairlines, numbered cells, one block of blue. */
export function HeroSwissGrid({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite text-ink">
      <div className="grid border-b border-ink md:grid-cols-4">
        {[story.kicker, story.place, story.period, `${story.readMinutes} min`].map((t, i) =>
        <p key={i} className="border-b border-ink px-5 py-3 font-mono text-xs md:border-b-0 md:border-r last:md:border-r-0">{String(i + 1).padStart(2, '0')} — {t}</p>
        )}
      </div>
      <div className="grid md:grid-cols-4">
        <h1 className="border-b border-ink p-6 font-tight text-5xl font-extrabold leading-[0.92] tracking-[-0.06em] md:col-span-3 md:border-b-0 md:border-r md:p-10 md:text-8xl">{story.title}</h1>
        <div className="flex flex-col justify-between bg-crier p-6 text-white">
          <p className="text-white/85">{story.hook}</p>
          <img src={story.image} alt={story.imageAlt} className="mt-6 aspect-square w-full object-cover grayscale" />
        </div>
      </div>
    </section>);

}