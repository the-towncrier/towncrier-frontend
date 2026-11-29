import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Opens straight into the story with an oversized blue drop cap. */
export function IntroDropCap({ story }: TemplateProps) {
  const text = story.body[0] ?? story.summary;
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-20">
      <div className="mx-auto max-w-2xl">
        <p className="font-mono text-xs text-crier">{story.place} · {story.period}</p>
        <p className="mt-6 font-serif text-2xl leading-[1.55] md:text-[28px]">
          <span className="float-left mr-3 mt-1 font-anton text-[96px] leading-[0.8] text-crier">{text.charAt(0)}</span>
          {text.slice(1)}
        </p>
      </div>
    </section>);

}