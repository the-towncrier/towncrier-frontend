import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';
import { portraitOr } from '../../../utils/placeholderImage';

/** Identity cards with a file number. Documentary with a wink. */
export function PeopleIdCards({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="w-full bg-ash px-6 py-16 md:px-14 md:py-20">
      <ul className="grid gap-5 md:grid-cols-2">
        {story.people.map((p, i) =>
        <li key={p.name} className="overflow-hidden rounded-[20px] bg-bone text-ink">
            <div className={`flex items-center justify-between px-5 py-2 font-mono text-[11px] ${a.bg} ${a.on}`}>
              <span>TOWNCRIER · PERSON FILE</span>
              <span>No. {story.id.slice(0, 3).toUpperCase()}-{String(i + 1).padStart(3, '0')}</span>
            </div>
            <div className="flex gap-5 p-5">
              {p.image ?
            <img src={p.image} alt="" className="h-[120px] w-[100px] shrink-0 object-cover" /> :

            <img src={portraitOr(p.image)} alt={p.name} className="h-[120px] w-[100px] shrink-0 bg-crierlight object-cover" />
            }
              <dl className="min-w-0 space-y-2 text-sm">
                <div><dt className="font-mono text-[10px] text-stone">NAME</dt><dd className="font-tight text-xl font-bold leading-tight tracking-tight">{p.name}</dd></div>
                <div><dt className="font-mono text-[10px] text-stone">ROLE</dt><dd>{p.role}</dd></div>
                <div><dt className="font-mono text-[10px] text-stone">NOTE</dt><dd className="leading-snug">{p.line}</dd></div>
              </dl>
            </div>
          </li>
        )}
      </ul>
    </section>);

}