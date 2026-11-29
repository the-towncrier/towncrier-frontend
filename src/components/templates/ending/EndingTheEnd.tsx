import React from 'react';
import { RotateCcwIcon, ArrowRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** A full-bleed blue curtain call with two clear exits. */
export function EndingTheEnd({ story }: TemplateProps) {
  return (
    <section className="relative flex min-h-[560px] w-full flex-col items-center justify-center overflow-hidden bg-crier px-6 py-16 text-center text-white">
      {[220, 380, 540, 700].map((s) =>
      <span key={s} className="absolute rounded-full border border-white/15" style={{ width: s, height: s }} aria-hidden />
      )}
      <p className="relative font-mono text-xs text-criersoft">{story.place} · {story.period}</p>
      <h2 className="relative mt-4 font-anton text-[22vw] uppercase leading-[0.8] md:text-[200px]">Fin.</h2>
      <p className="relative mt-4 max-w-md font-serif text-2xl italic">Somebody has to tell it. Thanks for listening.</p>
      <div className="relative mt-10 flex flex-wrap justify-center gap-3">
        <a href="#" className="inline-flex h-14 items-center gap-2 rounded-full bg-white px-7 font-tight font-bold text-crier">Next story <ArrowRightIcon className="h-5 w-5" /></a>
        <a href="#" className="inline-flex h-14 items-center gap-2 rounded-full border-2 border-white/40 px-7 font-tight font-bold"><RotateCcwIcon className="h-5 w-5" /> Start over</a>
      </div>
    </section>);

}