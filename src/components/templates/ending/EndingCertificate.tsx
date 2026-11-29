import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { TowncrierMark } from '../../brand/TowncrierLogo';

/** A certificate of completion, ready to screenshot and share. */
export function EndingCertificate({ story }: TemplateProps) {
  return (
    <section className="flex w-full justify-center bg-crierdeep px-6 py-16 md:py-20">
      <div className="w-full max-w-3xl border-[3px] border-tc-sun p-2">
        <div className="flex flex-col items-center border-2 border-crier bg-white px-6 py-12 text-center text-ink md:px-14">
          <TowncrierMark className="h-12 w-12 text-crier" />
          <p className="mt-4 font-mono text-xs tracking-[0.3em] text-crier">CERTIFICATE OF CURIOSITY</p>
          <p className="mt-6 font-serif text-2xl italic">This certifies that you now know the story of</p>
          <p className="mt-3 font-anton text-5xl uppercase leading-none md:text-7xl">{story.short}</p>
          <p className="mt-4 max-w-md text-ink/70">{story.summary}</p>
          <div className="mt-10 flex w-full justify-between border-t border-ink/20 pt-4 font-mono text-xs">
            <span>{story.period}</span>
            <span className="font-marker text-xl text-crier">Gangan</span>
          </div>
        </div>
      </div>
    </section>);

}