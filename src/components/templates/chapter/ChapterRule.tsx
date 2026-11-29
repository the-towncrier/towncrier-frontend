import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The quietest break: a hairline, a number and a title. */
export function ChapterRule({ story }: TemplateProps) {
  const i = Math.min(2, story.chapters.length - 1);
  const ch = story.chapters[i];
  return (
    <section className="w-full bg-white px-6 py-14 text-ink md:px-14">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-4">
          <span className="h-px flex-1 bg-hair" />
          <span className="font-mono text-xs text-crier">{String(i + 1).padStart(2, '0')} / {String(story.chapters.length).padStart(2, '0')}</span>
          <span className="h-px flex-1 bg-hair" />
        </div>
        <h2 className="mt-6 text-center font-serif text-4xl md:text-5xl">{ch.title}</h2>
      </div>
    </section>);

}