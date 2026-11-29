import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Leads with how long ago it happened. */
export function HeroYearsAgo({ story }: TemplateProps) {
  const y = parseInt(story.year.replace(/[^\d-]/g, ''), 10);
  const ago = Number.isFinite(y) ? new Date().getFullYear() - y : null;
  return (
    <section className="grid w-full items-end gap-10 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-24">
      <div className="md:col-span-7">
        {ago !== null && ago > 0 ?
        <p className="font-anton text-[26vw] leading-[0.8] text-crier md:text-[220px]">{ago.toLocaleString()}</p> :

        <p className="font-anton text-[26vw] leading-[0.8] text-crier md:text-[220px]">{story.year}</p>
        }
        <p className="mt-2 font-serif text-3xl italic">{ago !== null && ago > 0 ? `years ago, in ${story.place}…` : story.place}</p>
      </div>
      <div className="border-t-4 border-ink pt-5 md:col-span-5">
        <h1 className="font-tight text-4xl font-extrabold leading-tight tracking-[-0.05em]">{story.title}</h1>
        <p className="mt-3 text-stone">{story.hook}</p>
      </div>
    </section>);

}