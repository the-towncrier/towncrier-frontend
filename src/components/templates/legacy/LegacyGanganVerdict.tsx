import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** Gangan sums up the legacy in a single line, with the receipts underneath. */
export function LegacyGanganVerdict({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
        <Gangan mood="excited" size={140} trackCursor={false} label="" />
        <div className="rounded-[28px] bg-crier px-7 py-6 text-white">
          <p className="font-marker text-xl text-criersoft">Gangan’s verdict</p>
          <p className="mt-1 font-tight text-2xl font-bold md:text-3xl">The drum is still echoing from {story.year}.</p>
        </div>
      </div>
      <ul className="mt-10 grid gap-3 md:grid-cols-2">
        {story.legacy.map((l) =>
        <li key={l.title} className="rounded-[20px] bg-crierlight p-5">
            <p className="font-tight text-lg font-bold text-crier">{l.title}</p>
            <p className="mt-1 text-ink/75">{l.body}</p>
          </li>
        )}
      </ul>
    </section>);

}