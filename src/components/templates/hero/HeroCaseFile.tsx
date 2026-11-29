import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A case folder: tab, typed fields, clipped photo. For investigations. */
export function HeroCaseFile({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="ml-6 inline-block rounded-t-[14px] bg-white px-6 py-2 font-mono text-xs text-ink">FILE · {story.id.toUpperCase()}</div>
        <div className="grid gap-8 rounded-[18px] rounded-tl-none bg-white p-6 text-ink md:grid-cols-[1fr_280px] md:p-10">
          <div>
            <dl className="grid grid-cols-[90px_1fr] gap-y-2 border-b border-ink/20 pb-5 font-mono text-sm">
              <dt className="text-ink/50">SUBJECT</dt><dd>{story.short}</dd>
              <dt className="text-ink/50">PLACE</dt><dd>{story.place}</dd>
              <dt className="text-ink/50">PERIOD</dt><dd>{story.period}</dd>
            </dl>
            <h1 className="mt-6 font-anton text-5xl uppercase leading-[0.9] md:text-7xl">{story.title}</h1>
            <p className="mt-4 max-w-lg text-ink/75">{story.hook}</p>
          </div>
          <div className="relative">
            <span className="absolute -top-3 left-6 z-10 h-10 w-4 rounded-full border-[3px] border-stone" aria-hidden />
            <img src={story.image} alt={story.imageAlt} className="h-[300px] w-full rotate-2 border-[6px] border-white object-cover shadow-lg" />
            <span className="absolute bottom-4 right-[-8px] -rotate-12 border-[3px] border-tc-tomato px-3 py-1 font-anton text-xl uppercase text-tc-tomato">Open</span>
          </div>
        </div>
      </div>
    </section>);

}