import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** The lead person as a magazine cover, cover lines for the rest. */
export function PeopleCover({ story }: TemplateProps) {
  const [lead, ...rest] = story.people;
  return (
    <section className="flex w-full justify-center bg-crierlight px-6 py-16 md:py-20">
      <div className="relative h-[620px] w-full max-w-[460px] overflow-hidden bg-crier text-white shadow-[0_30px_60px_rgba(31,60,136,0.35)]">
        <PersonAvatar person={lead} className="absolute inset-0 h-full w-full !rounded-none text-[140px]" tone="bg-crierdeep text-criersoft" />
        <div className="absolute inset-0 bg-crierdeep/35" />
        <div className="relative flex h-full flex-col p-6">
          <p className="font-anton text-7xl uppercase leading-none text-tc-sun">Crier</p>
          <ul className="mt-auto space-y-2">
            {rest.slice(0, 3).map((p) => <li key={p.name} className="max-w-[200px] font-tight text-sm font-bold leading-tight">{p.name}: <span className="font-normal">{p.role}</span></li>)}
          </ul>
          <p className="mt-6 font-anton text-5xl uppercase leading-[0.9]">{lead.name}</p>
          <p className="mt-1 font-serif text-lg italic">{lead.line}</p>
        </div>
      </div>
    </section>);

}