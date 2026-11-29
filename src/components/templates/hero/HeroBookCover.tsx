import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The story as a hardback cover on a shelf of blue. */
export function HeroBookCover({ story }: TemplateProps) {
  return (
    <section className="grid w-full items-center gap-12 bg-crier px-6 py-16 md:grid-cols-2 md:px-14 md:py-20">
      <div className="mx-auto flex h-[480px] w-[330px] overflow-hidden rounded-r-[10px] shadow-[20px_30px_60px_rgba(0,0,0,0.4)]">
        <span className="w-5 bg-crierdeep" aria-hidden />
        <div className="relative flex flex-1 flex-col bg-white p-7 text-ink">
          <p className="font-mono text-[10px] tracking-[0.2em] text-crier">TOWNCRIER STORIES</p>
          <img src={story.image} alt={story.imageAlt} className="mt-5 h-[200px] w-full object-cover" />
          <p className="mt-5 font-serif text-4xl leading-[0.95]">{story.short}</p>
          <p className="mt-auto font-mono text-xs text-ink/60">{story.period}</p>
        </div>
      </div>
      <div className="text-white">
        <h1 className="font-tight text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
        <p className="mt-5 max-w-md text-lg text-white/80">{story.hook}</p>
        <p className="mt-8 font-mono text-xs text-criersoft">{story.chapters.length} chapters · {story.readMinutes} min</p>
      </div>
    </section>);

}