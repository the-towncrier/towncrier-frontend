import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Leads with how much story there is: chapter count big, the parts listed beside it. */
export function HeroChapterCount({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white text-ink">
      <img src={story.image} alt={story.imageAlt} className="h-[300px] w-full object-cover md:h-[380px]" />
      <div className="grid gap-10 px-6 py-12 md:grid-cols-12 md:px-14 md:py-16">
        <div className="md:col-span-7">
          <p className="font-mono text-xs text-crier">{story.kicker}</p>
          <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75">{story.hook}</p>
        </div>
        <div className="flex gap-6 md:col-span-5">
          <p className="font-anton text-8xl leading-none text-crier">{story.chapters.length}</p>
          <div>
            <p className="font-tight font-bold">{story.chapters.length === 1 ? 'chapter' : 'chapters'}</p>
            <ul className="mt-2 space-y-1 text-sm text-stone">
              {story.chapters.map((c) => <li key={c.title}>{c.title}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>);

}