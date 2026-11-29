import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** A strip of frames from the story's gallery. Cinematic and image-rich. */
export function HeroFilmstrip({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="w-full bg-ink py-14 text-bone md:py-20">
      <div className="px-6 md:px-14">
        <p className="font-mono text-xs text-bone/50">Reel 01 · {story.place} · {story.period}</p>
        <h1 className="mt-3 max-w-4xl font-tight text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
      </div>
      <div className="mt-10 bg-black py-3">
        <div className="flex justify-between px-2" aria-hidden>
          {Array.from({ length: 36 }).map((_, i) => <span key={i} className="h-2.5 w-4 rounded-[2px] bg-bone/20" />)}
        </div>
        <div className="my-3 grid grid-cols-2 gap-2 px-2 md:grid-cols-4">
          {story.gallery.map((src, i) =>
          <div key={src} className="relative h-[200px] md:h-[240px]">
              <img src={src} alt="" className={`h-full w-full object-cover ${i ? 'bw' : ''}`} />
              <span className="absolute bottom-2 left-2 font-mono text-[10px] text-bone/80">{String(i + 1).padStart(2, '0')}A</span>
            </div>
          )}
        </div>
        <div className="flex justify-between px-2" aria-hidden>
          {Array.from({ length: 36 }).map((_, i) => <span key={i} className="h-2.5 w-4 rounded-[2px] bg-bone/20" />)}
        </div>
      </div>
      <p className={`mt-8 max-w-2xl px-6 font-serif text-2xl italic leading-snug md:px-14 ${a.onDark}`}>{story.hook}</p>
    </section>);

}