import React from 'react';
import { SearchIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** The reader's AI Studio search, shown as the opening line, with the story as the answer. */
export function HeroSearch({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-14 text-ink md:px-14 md:py-20">
      <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-full bg-white px-6 py-4 shadow-[0_12px_30px_rgba(31,60,136,0.1)]">
        <SearchIcon className="h-5 w-5 shrink-0 text-crier" />
        <p className="truncate text-lg">{story.prompt}</p>
      </div>
      <div className="mx-auto mt-12 grid max-w-6xl gap-10 md:grid-cols-12">
        <div className="md:col-span-6 md:self-center">
          <p className="font-mono text-xs text-crier">AI Studio found</p>
          <h1 className="mt-3 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink/75">{story.hook}</p>
        </div>
        <img src={story.image} alt={story.imageAlt} className="aspect-[4/3] w-full rounded-[24px] object-cover md:col-span-6" />
      </div>
    </section>);

}