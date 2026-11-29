import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** Gangan gives the briefing in a speech bubble. */
export function IntroGanganBrief({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[220px_1fr]">
        <div className="flex justify-center"><Gangan mood="happy" size={200} trackCursor={false} label="Gangan" /></div>
        <div className="relative rounded-[32px] bg-white p-8 md:p-10">
          <span className="absolute -left-3 top-12 hidden h-6 w-6 rotate-45 bg-white md:block" aria-hidden />
          <p className="font-marker text-2xl text-crier">Okay, quick version…</p>
          <p className="mt-3 font-tight text-2xl font-bold leading-snug tracking-tight md:text-3xl">{story.hook}</p>
          <p className="mt-4 text-lg text-ink/70">{story.summary}</p>
        </div>
      </div>
    </section>);

}