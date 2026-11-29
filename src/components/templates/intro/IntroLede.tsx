import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A newspaper lede: big opening sentence with a byline rail. */
export function IntroLede({ story }: TemplateProps) {
  return (
    <section className="grid w-full gap-8 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-24">
      <aside className="space-y-3 border-t-4 border-crier pt-4 font-mono text-xs text-stone md:col-span-3">
        <p>{story.place}</p>
        <p>{story.period}</p>
        <p>{story.readMinutes} min read</p>
        <p className="text-crier">Asked: “{story.prompt}”</p>
      </aside>
      <div className="md:col-span-9">
        <p className="font-serif text-4xl leading-[1.12] md:text-6xl">
          <span className="text-crier">{story.hook.split(' ').slice(0, 4).join(' ')}</span> {story.hook.split(' ').slice(4).join(' ')}
        </p>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink/70">{story.summary}</p>
      </div>
    </section>);

}