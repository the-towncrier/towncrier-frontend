import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** Title with the story's cast lined up beneath it. For people-led stories. */
export function HeroPeopleRow({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-14 text-ink md:px-14 md:py-20">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="font-mono text-xs text-crier">{story.kicker}</p>
          <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{story.hook}</p>
        </div>
        <img src={story.image} alt={story.imageAlt} className="aspect-square w-full rounded-[28px] object-cover md:col-span-5" />
      </div>
      <ul className="mt-12 flex flex-wrap gap-6 border-t border-hair pt-8">
        {story.people.map((p) =>
        <li key={p.name} className="flex items-center gap-3">
            <PersonAvatar person={p} className="h-12 w-12" />
            <span><span className="block font-tight font-bold leading-tight">{p.name}</span><span className="block text-xs text-stone">{p.role}</span></span>
          </li>
        )}
      </ul>
    </section>);

}