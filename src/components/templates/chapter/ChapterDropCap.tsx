import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Book-like opener: small title, serif body, oversized drop cap. */
export function ChapterDropCap({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const ch = story.chapters[1] ?? story.chapters[0];
  return (
    <section className="w-full bg-canvas px-6 py-16 text-ink md:py-24">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs">II</span>
          <span className="h-px flex-1 bg-ink/25" />
          <h2 className="font-tight text-sm font-bold uppercase tracking-[0.14em]">{ch.title}</h2>
          <span className="h-px flex-1 bg-ink/25" />
        </div>
        <p className="mt-10 font-serif text-2xl leading-[1.55] md:text-[28px]">
          <span className={`float-left mr-3 mt-1 font-anton text-[96px] leading-[0.8] ${a.onLight}`}>{ch.body[0]}</span>
          {ch.body.slice(1)} {story.summary}
        </p>
      </div>
    </section>);

}