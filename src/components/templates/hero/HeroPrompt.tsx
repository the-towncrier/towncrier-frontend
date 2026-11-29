import React from 'react';
import { ArrowUpIcon, SparklesIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';
import { Gangan } from '../../mascot/Gangan';

/** AI Studio native: the reader's prompt becomes the opening line. */
export function HeroPrompt({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="w-full bg-ink px-6 py-14 text-bone md:px-14 md:py-20">
      <div className="flex max-w-3xl items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-ink">
        <span className="min-w-0 flex-1 truncate font-tight text-lg font-medium">{story.prompt}</span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-crier text-white"><ArrowUpIcon className="h-5 w-5" /></span>
      </div>
      <div className="mt-6 flex items-center gap-3 text-sm text-bone/60">
        <Gangan mood="excited" size={56} trackCursor={false} label="" />
        <span className="flex items-center gap-2"><SparklesIcon className="h-4 w-4" /> Gangan wrote you a story · {story.chapters.length} chapters</span>
      </div>
      <div className="mt-12 grid gap-10 md:grid-cols-12 md:items-end">
        <h1 className="font-anton text-6xl uppercase leading-[0.86] md:col-span-7 md:text-[110px]">
          {story.title}
        </h1>
        <div className="md:col-span-5">
          <img src={story.image} alt={story.imageAlt} className="h-[300px] w-full rounded-[28px] object-cover" />
          <p className={`mt-4 font-mono text-xs ${a.onDark}`}>{story.period} · {story.place}</p>
        </div>
      </div>
    </section>);

}