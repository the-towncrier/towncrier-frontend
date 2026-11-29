import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { portraitOr } from '../../../utils/placeholderImage';

/** Leads with the central person: a large portrait, their name and role, then the title. */
export function HeroPortrait({ story }: TemplateProps) {
  const p = story.people[0];
  return (
    <section className="grid w-full bg-white text-ink md:min-h-[620px] md:grid-cols-2">
      <img src={portraitOr(p.image)} alt={p.name} className="h-[420px] w-full bg-crierlight object-cover md:h-full" />
      <div className="flex flex-col justify-center px-6 py-14 md:px-14">
        <p className="font-mono text-xs text-crier">{p.role}</p>
        <p className="mt-2 font-serif text-3xl italic">{p.name}</p>
        <h1 className="mt-8 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/75">{story.hook}</p>
      </div>
    </section>);

}