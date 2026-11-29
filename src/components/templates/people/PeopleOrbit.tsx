import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** The main figure at the centre, everyone else in orbit around them. */
export function PeopleOrbit({ story }: TemplateProps) {
  const [lead, ...rest] = story.people;
  const [pick, setPick] = useState(lead);
  return (
    <section className="grid w-full items-center gap-10 bg-ink px-6 py-16 text-bone md:grid-cols-2 md:px-14 md:py-20">
      <div className="relative mx-auto aspect-square w-full max-w-[420px]">
        <span className="absolute inset-[12%] rounded-full border border-dashed border-criersoft/40" aria-hidden />
        <button type="button" onClick={() => setPick(lead)} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-label={lead.name}>
          <PersonAvatar person={lead} className="h-32 w-32 border-4 border-crier text-4xl" />
        </button>
        {rest.map((p, i) => {
          const a = i / rest.length * Math.PI * 2 - Math.PI / 2;
          return (
            <button key={p.name} type="button" onClick={() => setPick(p)} aria-label={p.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + Math.cos(a) * 38}%`, top: `${50 + Math.sin(a) * 38}%` }}>
              <PersonAvatar person={p} className={`h-16 w-16 text-lg ${pick.name === p.name ? 'ring-4 ring-tc-sun' : ''}`} tone="bg-criersoft text-ink" />
            </button>);

        })}
      </div>
      <div aria-live="polite">
        <p className="font-mono text-xs text-criersoft">{pick.role}</p>
        <p className="mt-2 font-anton text-6xl uppercase leading-none">{pick.name}</p>
        <p className="mt-4 text-lg text-bone/75">{pick.line}</p>
        <p className="mt-6 font-mono text-xs text-bone/40">Tap a circle to switch</p>
      </div>
    </section>);

}