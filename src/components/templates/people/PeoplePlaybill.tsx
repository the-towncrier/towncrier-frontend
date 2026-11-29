import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A theatre playbill: "the cast, in order of appearance". */
export function PeoplePlaybill({ story }: TemplateProps) {
  return (
    <section className="flex w-full justify-center bg-crierdeep px-6 py-16 md:py-20">
      <div className="w-full max-w-xl border-[3px] border-tc-sun p-2">
        <div className="border border-tc-sun px-6 py-10 text-center text-white md:px-10">
          <p className="font-mono text-xs tracking-[0.3em] text-tc-sun">TOWNCRIER PRESENTS</p>
          <h2 className="mt-3 font-serif text-4xl italic md:text-5xl">{story.title}</h2>
          <p className="mt-8 font-mono text-[11px] tracking-[0.2em] text-criersoft">THE CAST, IN ORDER OF APPEARANCE</p>
          <ul className="mt-4 space-y-4">
            {story.people.map((p) =>
            <li key={p.name}>
                <p className="font-anton text-3xl uppercase">{p.name}</p>
                <p className="text-sm text-white/65">as {p.role}</p>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>);

}