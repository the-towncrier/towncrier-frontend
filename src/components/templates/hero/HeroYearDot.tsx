import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A long line of the story's years with the key year marked; title and image above. */
export function HeroYearDot({ story }: TemplateProps) {
  const years = story.timeline.map((e) => e.year);
  const key = years.includes(story.year) ? story.year : years[0];
  return (
    <section className="w-full bg-canvas px-6 py-14 text-ink md:px-14 md:py-20">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-6 md:self-center">
          <p className="font-mono text-xs text-crier">{story.kicker}</p>
          <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink/75">{story.hook}</p>
        </div>
        <img src={story.image} alt={story.imageAlt} className="aspect-[4/3] w-full rounded-[24px] object-cover md:col-span-6" />
      </div>
      <ol className="relative mt-14 flex justify-between" aria-label="Key years">
        <span className="absolute inset-x-0 top-[7px] h-0.5 bg-criersoft" aria-hidden />
        {years.map((y, i) =>
        <li key={y + i} className="relative flex flex-col items-center">
            <span className={`rounded-full ${y === key ? 'h-4 w-4 bg-crier ring-4 ring-crierlight' : 'mt-[3px] h-2.5 w-2.5 bg-crierdeep'}`} />
            <span className={`mt-3 font-mono text-xs ${y === key ? 'font-bold text-crier' : 'text-stone'}`}>{y}</span>
          </li>
        )}
      </ol>
    </section>);

}