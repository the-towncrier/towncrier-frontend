import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** A magazine cover: masthead, photo, cover lines pulled from the chapters. */
export function HeroMagazine({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="relative min-h-[680px] w-full overflow-hidden bg-ink text-bone">
      <img src={story.image} alt={story.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-ink/35" />
      <div className="relative flex min-h-[680px] flex-col px-6 py-8 md:px-14">
        <div className="flex items-end justify-between border-b border-bone/40 pb-3">
          <p className="font-tight text-6xl font-extrabold tracking-[-0.07em] md:text-[110px] md:leading-[0.85]">towncrier</p>
          <p className="hidden text-right font-mono text-xs md:block">Issue {story.year}<br />{story.readMinutes} min</p>
        </div>
        <ul className="mt-8 max-w-[260px] space-y-5">
          {story.chapters.slice(0, 3).map((c, i) =>
          <li key={c.title} className="border-l-4 border-bone pl-3">
              <span className={`font-mono text-[11px] ${a.onDark}`}>Ch. {i + 1}</span>
              <span className="block font-tight text-lg font-bold leading-tight">{c.title}</span>
            </li>
          )}
        </ul>
        <div className="mt-auto">
          <span className={`inline-block px-3 py-1 font-mono text-xs ${a.bg} ${a.on}`}>{story.kicker}</span>
          <h1 className="mt-4 max-w-4xl font-anton text-6xl uppercase leading-[0.86] [text-shadow:0_4px_30px_rgba(0,0,0,0.4)] md:text-[110px]">{story.title}</h1>
        </div>
      </div>
    </section>);

}