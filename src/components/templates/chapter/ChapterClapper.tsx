import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A film clapperboard: scene, take, title. */
export function ChapterClapper({ story }: TemplateProps) {
  const i = Math.min(2, story.chapters.length - 1);
  const ch = story.chapters[i];
  return (
    <section className="flex w-full justify-center bg-ink px-6 py-16 md:py-20">
      <div className="w-full max-w-2xl">
        <div className="flex h-14 -rotate-3 origin-bottom-left overflow-hidden rounded-t-[10px]">
          {Array.from({ length: 8 }).map((_, k) => <span key={k} className={`flex-1 -skew-x-[30deg] ${k % 2 ? 'bg-white' : 'bg-crier'}`} />)}
        </div>
        <div className="rounded-b-[14px] bg-char p-6 font-mono text-bone">
          <div className="grid grid-cols-3 gap-4 border-b border-white/20 pb-4 text-xs text-bone/60">
            <p>SCENE<br /><span className="text-2xl text-white">{i + 1}</span></p>
            <p>TAKE<br /><span className="text-2xl text-white">1</span></p>
            <p>YEAR<br /><span className="text-2xl text-white">{story.year}</span></p>
          </div>
          <h2 className="mt-5 font-anton text-5xl uppercase leading-none text-white">{ch.title}</h2>
          <p className="mt-2 text-sm text-bone/70">{ch.body}</p>
        </div>
      </div>
    </section>);

}