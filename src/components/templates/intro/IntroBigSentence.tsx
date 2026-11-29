import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The summary, set huge in blue. Nothing else. */
export function IntroBigSentence({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-20 md:px-14 md:py-28">
      <p className="max-w-6xl font-tight text-4xl font-extrabold leading-[1.05] tracking-[-0.05em] text-white md:text-7xl">{story.summary}</p>
    </section>);

}