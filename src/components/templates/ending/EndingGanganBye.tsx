import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** Gangan signs off with a pun. */
export function EndingGanganBye({ story }: TemplateProps) {
  return (
    <section className="flex w-full flex-col items-center bg-crierlight px-6 py-16 text-center text-ink md:py-20">
      <Gangan mood="happy" size={200} trackCursor={false} label="Gangan waving goodbye" />
      <p className="mt-6 font-anton text-6xl uppercase leading-none md:text-8xl">That’s a wrap.</p>
      <p className="mt-3 font-serif text-2xl italic">Thanks for drumming along to {story.short}. Beat you to the next one.</p>
      <a href="#" className="mt-8 inline-flex h-14 items-center rounded-full bg-crier px-7 font-tight font-bold text-white">Next story</a>
    </section>);

}