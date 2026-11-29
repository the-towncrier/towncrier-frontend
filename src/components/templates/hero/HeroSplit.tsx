import React from 'react';
import { ArrowDownIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Solid accent panel beside the photo. Loud, clean, brand-forward. */
export function HeroSplit({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="grid w-full md:min-h-[620px] md:grid-cols-2">
      <div className={`flex flex-col justify-between gap-10 p-8 md:p-14 ${a.bg} ${a.on}`}>
        <p className="font-mono text-xs">{story.kicker}</p>
        <div>
          <h1 className="font-archivo text-5xl leading-[0.92] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed opacity-80">{story.hook}</p>
        </div>
        <div className="flex items-center justify-between font-mono text-xs">
          <span>{story.period} · {story.place}</span>
          <span className="flex items-center gap-2">Scroll <ArrowDownIcon className="h-4 w-4" /></span>
        </div>
      </div>
      <div className="relative min-h-[360px]">
        <img src={story.image} alt={story.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
      </div>
    </section>);

}