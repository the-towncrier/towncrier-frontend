import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Title on the left, the chapter list as a table of contents on the right. */
export function HeroIndex({ story }: TemplateProps) {
  return (
    <section className="grid w-full gap-10 bg-crier px-6 py-14 text-white md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-7">
        <img src={story.image} alt={story.imageAlt} className="h-56 w-full rounded-[20px] object-cover md:h-72" />
        <h1 className="mt-8 font-anton text-5xl uppercase leading-[0.92] md:text-7xl">{story.title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{story.hook}</p>
      </div>
      <nav aria-label="Chapters" className="md:col-span-4 md:col-start-9">
        <p className="font-mono text-xs text-criersoft">In this story · {story.readMinutes} min</p>
        <ol className="mt-4">
          {story.chapters.map((c, i) =>
          <li key={c.title} className="flex gap-4 border-t border-white/25 py-4">
              <span className="font-mono text-sm text-criersoft">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-tight text-lg font-bold leading-snug">{c.title}</span>
            </li>
          )}
        </ol>
      </nav>
    </section>);

}