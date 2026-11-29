import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** Gangan announces the story: "Hear ye, hear ye!" */
export function HeroGangan({ story }: TemplateProps) {
  return (
    <section className="grid min-h-[620px] w-full items-center gap-8 bg-crierlight px-6 py-16 text-ink md:grid-cols-[1fr_auto] md:px-14">
      <div>
        <p className="font-marker text-3xl text-crier">Hear ye, hear ye!</p>
        <h1 className="mt-4 max-w-4xl font-anton text-6xl uppercase leading-[0.88] md:text-[110px]">{story.title}</h1>
        <p className="mt-6 max-w-xl text-xl">{story.hook}</p>
        <p className="mt-8 inline-block rounded-full bg-crier px-5 py-2 font-mono text-xs text-white">{story.place} · {story.period}</p>
      </div>
      <div className="flex justify-center"><Gangan mood="excited" talking size={280} trackCursor={false} label="Gangan announcing the story" /></div>
    </section>);

}