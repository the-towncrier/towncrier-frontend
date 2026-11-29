import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** The cast in an imagined group chat, each with their one line. Labelled as imagined. */
export function PeopleGroupChat({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <div className="mx-auto max-w-2xl rounded-[28px] bg-white p-5 shadow-[0_20px_50px_rgba(31,60,136,0.12)] md:p-6">
        <div className="border-b border-hair pb-3">
          <p className="font-tight font-bold text-ink">{story.short} · group chat</p>
          <p className="text-xs text-stone">{story.people.length} members · imagined chat, real people</p>
        </div>
        <ul className="mt-4 space-y-4">
          {story.people.map((p, i) =>
          <li key={p.name} className={`flex items-end gap-3 ${i % 2 ? 'flex-row-reverse' : ''}`}>
              <PersonAvatar person={p} className="h-10 w-10 text-sm" />
              <div className={`max-w-[78%] rounded-[20px] px-4 py-3 ${i % 2 ? 'rounded-br-[6px] bg-crier text-white' : 'rounded-bl-[6px] bg-crierlight text-ink'}`}>
                <p className={`text-xs font-bold ${i % 2 ? 'text-criersoft' : 'text-crier'}`}>{p.name}</p>
                <p>{p.line}</p>
              </div>
            </li>
          )}
        </ul>
      </div>
    </section>);

}