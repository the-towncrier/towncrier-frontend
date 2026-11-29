import React, { useState } from 'react';
import { CheckIcon, PlusIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Follow the topics this story touched to get more like it. */
export function EndingFollowTopics({ story }: TemplateProps) {
  const topics = Array.from(new Set([story.kicker, story.place.split(',').pop()?.trim() || story.place, story.period, ...story.people.slice(0, 2).map((p) => p.name)].filter(Boolean)));
  const [on, setOn] = useState<string[]>([]);
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">More like this</h2>
      <p className="mt-2 text-bone/70">Follow a topic and Towncrier will bring you the next story.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        {topics.map((t) => {
          const f = on.includes(t);
          return (
            <button key={t} type="button" onClick={() => setOn((o) => f ? o.filter((x) => x !== t) : [...o, t])} aria-pressed={f} className={`inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full px-5 font-tight font-bold transition-colors duration-150 ${f ? 'bg-tc-sun text-ink' : 'bg-char text-bone hover:bg-crierdeep'}`}>
              {f ? <CheckIcon className="h-4 w-4" /> : <PlusIcon className="h-4 w-4" />}{t}
            </button>);

        })}
      </div>
    </section>);

}