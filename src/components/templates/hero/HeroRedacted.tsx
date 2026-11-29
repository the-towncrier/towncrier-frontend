import React, { useState } from 'react';
import { EyeIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** The title starts blacked out; one tap declassifies it. Curiosity-first. */
export function HeroRedacted({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const [open, setOpen] = useState(false);
  const words = story.title.split(' ');
  return (
    <section className="w-full bg-paperwhite px-6 py-14 text-ink md:px-14 md:py-20">
      <div className="flex items-center justify-between font-mono text-xs text-stone">
        <span>FILE · {story.id.toUpperCase()}</span>
        <span>{story.coords}</span>
      </div>
      <p className={`mt-10 font-anton text-5xl uppercase md:text-7xl ${a.onLight}`}>Wait… what?</p>
      <h1 className="mt-6 font-tight text-5xl font-extrabold leading-[1.08] tracking-[-0.05em] md:text-7xl">
        {words.map((w, i) =>
        <span key={i} className="mr-[0.25em] inline-block">
            <span className={`transition-colors duration-200 ${!open && i % 2 === 1 ? 'bg-ink text-ink' : ''}`}>{w}</span>
          </span>
        )}
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone">{story.hook}</p>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-tight text-sm font-bold text-bone transition-transform duration-150 active:scale-[0.97]">
        
        <EyeIcon className="h-4 w-4" /> {open ? 'Classify again' : 'Declassify'}
      </button>
    </section>);

}