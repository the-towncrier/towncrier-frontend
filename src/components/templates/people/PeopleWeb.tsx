import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';
import { portraitOr } from '../../../utils/placeholderImage';

/** The main character in the middle, everyone else connected to them. */
export function PeopleWeb({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const [lead, ...rest] = story.people;
  const pos = [
  { x: 16, y: 22 },
  { x: 84, y: 22 },
  { x: 50, y: 88 }];

  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">Connected</h2>
      <div className="relative mx-auto mt-8 hidden h-[520px] max-w-4xl md:block">
        <svg className="absolute inset-0 h-full w-full" aria-hidden>
          {pos.slice(0, rest.length).map((p, i) =>
          <line key={i} x1="50%" y1="50%" x2={`${p.x}%`} y2={`${p.y}%`} stroke="#0f131c" strokeWidth="2" strokeDasharray="6 6" />
          )}
        </svg>
        <div className={`absolute left-1/2 top-1/2 flex h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full text-center ${a.bg} ${a.on}`}>
          <img src={portraitOr(lead.image)} alt="" className="h-20 w-20 rounded-full border-4 border-white object-cover" />
          <span className="mt-1 px-4 font-tight text-sm font-bold leading-tight">{lead.name}</span>
        </div>
        {rest.slice(0, 3).map((p, i) =>
        <div key={p.name} className="absolute w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] bg-white p-4 text-center shadow-[0_12px_30px_rgba(15,19,28,0.1)]" style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%` }}>
            <p className="font-tight text-lg font-bold leading-tight">{p.name}</p>
            <p className="mt-1 text-xs text-stone">{p.role}</p>
          </div>
        )}
      </div>
      <ul className="mt-8 space-y-4 md:hidden">
        {story.people.map((p) =>
        <li key={p.name} className="rounded-[20px] bg-white p-4">
            <p className="font-tight text-lg font-bold">{p.name}</p>
            <p className="text-xs text-stone">{p.role}</p>
          </li>
        )}
      </ul>
    </section>);

}