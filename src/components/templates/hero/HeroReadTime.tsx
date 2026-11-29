import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A reading-time dial beside the title: sets expectations for a quick read. */
export function HeroReadTime({ story }: TemplateProps) {
  const pct = Math.min(1, story.readMinutes / 15);
  const C = 2 * Math.PI * 54;
  return (
    <section className="grid w-full items-center gap-10 bg-crierlight px-6 py-14 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-8">
        <p className="font-mono text-xs text-crier">{story.kicker}</p>
        <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{story.hook}</p>
        <img src={story.image} alt={story.imageAlt} className="mt-8 h-48 w-full rounded-[20px] object-cover md:h-64" />
      </div>
      <div className="relative mx-auto h-48 w-48 md:col-span-4">
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx="60" cy="60" r="54" fill="none" stroke="#ffffff" strokeWidth="10" />
          <circle cx="60" cy="60" r="54" fill="none" stroke="#1f3c88" strokeWidth="10" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} />
        </svg>
        <p className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-anton text-5xl text-crier">{story.readMinutes}</span>
          <span className="font-mono text-xs text-stone">min read</span>
        </p>
      </div>
    </section>);

}