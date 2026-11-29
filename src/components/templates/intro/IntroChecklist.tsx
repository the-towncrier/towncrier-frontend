import React, { useState } from 'react';
import { CheckIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** "By the end you'll know…" Readers tick items off as they go. */
export function IntroChecklist({ story }: TemplateProps) {
  const [done, setDone] = useState<string[]>([]);
  const toggle = (t: string) => setDone((d) => d.includes(t) ? d.filter((x) => x !== t) : [...d, t]);
  return (
    <section className="grid w-full gap-10 bg-crier px-6 py-16 text-white md:grid-cols-12 md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase leading-[0.9] md:col-span-5 md:text-6xl">By the end, you’ll know</h2>
      <ul className="space-y-3 md:col-span-7">
        {story.takeaways.map((t) => {
          const on = done.includes(t);
          return (
            <li key={t}>
              <button type="button" onClick={() => toggle(t)} aria-pressed={on} className="flex w-full items-start gap-4 rounded-[18px] bg-white/10 p-4 text-left transition-colors duration-150 hover:bg-white/15">
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] border-2 ${on ? 'border-tc-sun bg-tc-sun text-ink' : 'border-white/50'}`}>{on && <CheckIcon className="h-4 w-4" />}</span>
                <span className={`text-lg ${on ? 'text-white/60 line-through' : ''}`}>{t}</span>
              </button>
            </li>);

        })}
      </ul>
    </section>);

}