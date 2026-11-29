import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** "In this story": chapters as a clickable route through the piece. */
export function IntroContents({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-anton text-6xl uppercase leading-none md:text-8xl">In this story</h2>
        <p className="font-mono text-xs text-criersoft">{story.readMinutes} min total</p>
      </div>
      <ol className="mt-10 grid gap-3 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
        {story.chapters.map((c, i) =>
        <li key={c.title}>
            <a href="#" className="flex h-full flex-col rounded-[22px] bg-char p-5 transition-colors duration-150 hover:bg-crier">
              <span className="font-anton text-4xl text-criersoft">{i + 1}</span>
              <span className="mt-6 font-tight text-xl font-bold leading-tight">{c.title}</span>
            </a>
          </li>
        )}
      </ol>
    </section>);

}