import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The chapter framed as the question it answers. */
export function ChapterQuestion({ story }: TemplateProps) {
  const i = Math.min(2, story.chapters.length - 1);
  const ch = story.chapters[i];
  return (
    <section className="w-full bg-crierlight px-6 py-20 text-ink md:px-14 md:py-28">
      <p className="font-mono text-xs">Chapter {i + 1} asks</p>
      <h2 className="mt-4 max-w-5xl font-serif text-5xl italic leading-[1.02] md:text-8xl">So what happened in “{ch.title}”?</h2>
      <p className="mt-8 max-w-2xl border-l-4 border-crier pl-5 text-xl">{ch.body}</p>
    </section>);

}