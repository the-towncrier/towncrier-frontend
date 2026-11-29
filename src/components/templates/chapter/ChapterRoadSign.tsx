import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A highway sign announcing the next stop in the story. */
export function ChapterRoadSign({ story }: TemplateProps) {
  const i = Math.min(1, story.chapters.length - 1);
  const ch = story.chapters[i];
  const next = story.chapters[i + 1];
  return (
    <section className="flex w-full flex-col items-center bg-crierlight px-6 py-16 md:py-20">
      <div className="w-full max-w-2xl rounded-[18px] border-[6px] border-white bg-crier p-6 text-white shadow-[0_20px_40px_rgba(31,60,136,0.3)] outline outline-2 outline-crier md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-tight text-sm font-bold text-criersoft">NOW ENTERING</p>
            <h2 className="mt-1 font-tight text-4xl font-extrabold leading-tight md:text-5xl">{ch.title}</h2>
          </div>
          <span className="rounded-[8px] bg-tc-sun px-3 py-1 font-anton text-3xl text-ink">{i + 1}</span>
        </div>
        {next && <p className="mt-6 border-t-2 border-white/30 pt-4 font-tight font-bold">Next: {next.title} →</p>}
      </div>
      <span className="h-16 w-4 bg-stone" aria-hidden />
      <p className="mt-6 max-w-xl text-center text-lg text-ink">{ch.body}</p>
    </section>);

}