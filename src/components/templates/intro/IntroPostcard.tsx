import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The summary as a postcard from the place itself. */
export function IntroPostcard({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 md:py-20">
      <div className="mx-auto grid max-w-4xl -rotate-1 gap-6 bg-white p-6 shadow-[0_30px_60px_rgba(0,0,0,0.3)] md:grid-cols-[1fr_1px_1fr] md:p-10">
        <div>
          <p className="font-marker text-2xl text-crier">Greetings from {story.place}!</p>
          <p className="mt-4 font-serif text-xl leading-relaxed text-ink">{story.summary}</p>
          <p className="mt-4 font-marker text-lg text-ink">— Gangan</p>
        </div>
        <span className="hidden bg-ink/20 md:block" aria-hidden />
        <div className="flex flex-col">
          <img src={story.image} alt="" className="ml-auto h-28 w-24 border-4 border-white object-cover" />
          <div className="mt-auto space-y-3 pt-8 font-mono text-sm text-ink/70">
            <p className="border-b border-ink/30 pb-1">To: a curious reader</p>
            <p className="border-b border-ink/30 pb-1">{story.period}</p>
          </div>
        </div>
      </div>
    </section>);

}