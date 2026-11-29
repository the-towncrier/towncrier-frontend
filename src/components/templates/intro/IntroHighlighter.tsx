import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Key words in the summary marked with a yellow highlighter. */
export function IntroHighlighter({ story }: TemplateProps) {
  const keys = [story.short, story.place, ...story.people.map((p) => p.name)].filter(Boolean);
  const re = new RegExp(`(${keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  const parts = story.summary.split(re);
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-20">
      <p className="mx-auto max-w-4xl font-tight text-3xl font-bold leading-[1.35] tracking-[-0.03em] md:text-5xl">
        {parts.map((p, i) => keys.includes(p) ? <mark key={i} className="bg-tc-sun px-1 text-ink">{p}</mark> : <span key={i}>{p}</span>)}
      </p>
    </section>);

}