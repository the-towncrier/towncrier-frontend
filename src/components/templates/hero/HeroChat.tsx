import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** The reader's question as a chat bubble; Gangan replies with the story's title. */
export function HeroChat({ story }: TemplateProps) {
  return (
    <section className="grid w-full gap-10 bg-crierlight px-6 py-14 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="space-y-5 md:col-span-7">
        <p className="ml-auto w-fit max-w-md rounded-[24px] rounded-br-[6px] bg-white px-5 py-4 text-lg">{story.prompt}</p>
        <div className="flex items-end gap-3">
          <Gangan size={64} mood="excited" trackCursor={false} className="shrink-0" />
          <div className="rounded-[28px] rounded-bl-[6px] bg-crier p-6 text-white md:p-8">
            <h1 className="font-tight text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] md:text-5xl">{story.title}</h1>
            <p className="mt-4 leading-relaxed text-white/85">{story.hook}</p>
          </div>
        </div>
      </div>
      <img src={story.image} alt={story.imageAlt} className="aspect-[4/5] w-full rounded-[28px] object-cover md:col-span-5" />
    </section>);

}