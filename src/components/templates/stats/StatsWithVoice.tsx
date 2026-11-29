import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** Each number paired with a person from the story, to make it human. */
export function StatsWithVoice({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <ul className="grid gap-4 md:grid-cols-2">
        {story.stats.map((s, i) => {
          const p = story.people[i % Math.max(1, story.people.length)];
          return (
            <li key={s.label} className="flex flex-col rounded-[24px] bg-white p-6">
              <p className="font-anton text-6xl leading-none text-crier">{s.value}</p>
              <p className="mt-2 text-stone">{s.label}</p>
              {p &&
              <div className="mt-auto flex items-center gap-3 border-t border-hair pt-4">
                  <PersonAvatar person={p} className="h-10 w-10 text-xs" />
                  <p className="text-sm italic text-ink">“{p.line}” <span className="not-italic text-stone">— {p.name}</span></p>
                </div>
              }
            </li>);

        })}
      </ul>
    </section>);

}