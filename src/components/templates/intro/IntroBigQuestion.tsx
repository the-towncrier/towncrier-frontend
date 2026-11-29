import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The question the story answers, set huge; the answer underneath. */
export function IntroBigQuestion({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierdeep px-6 py-20 text-white md:px-14 md:py-28">
      <p className="font-mono text-xs text-criersoft">The question</p>
      <h2 className="mt-4 max-w-5xl font-serif text-5xl italic leading-[1.02] md:text-8xl">{story.prompt.replace(/[?.!]+$/, '')}?</h2>
      <div className="mt-12 grid gap-6 border-t border-white/20 pt-8 md:grid-cols-12">
        <p className="font-mono text-xs text-criersoft md:col-span-2">The short answer</p>
        <p className="text-2xl leading-snug md:col-span-8">{story.hook}</p>
      </div>
    </section>);

}