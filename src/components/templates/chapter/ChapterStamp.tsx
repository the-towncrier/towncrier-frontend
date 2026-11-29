import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Rubber-stamped onto archive paper. */
export function ChapterStamp({ story }: TemplateProps) {
  const i = Math.min(2, story.chapters.length - 1);
  const ch = story.chapters[i];
  return (
    <section className="w-full bg-canvas px-6 py-20 text-ink md:px-14">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="-rotate-3 rounded-[10px] border-[5px] border-crier px-8 py-4 text-crier">
          <p className="font-mono text-xs tracking-[0.3em]">FILE NO. {String(i + 1).padStart(3, '0')}</p>
          <h2 className="font-anton text-5xl uppercase leading-none md:text-7xl">{ch.title}</h2>
        </div>
        <p className="mt-8 max-w-xl font-mono text-sm leading-relaxed">{ch.body}</p>
      </div>
    </section>);

}