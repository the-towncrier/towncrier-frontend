import React from 'react';
import { CheckIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** "What you now know": the takeaways, ticked off. */
export function EndingRecap({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div className="grid gap-10 md:grid-cols-12">
        <h2 className="font-anton text-6xl uppercase leading-[0.88] md:col-span-5 md:text-8xl">What you now know</h2>
        <ul className="space-y-4 md:col-span-7">
          {story.takeaways.map((t) =>
          <li key={t} className="flex items-start gap-4 rounded-[20px] bg-white/10 p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-tc-sun text-ink"><CheckIcon className="h-5 w-5" /></span>
              <span className="text-xl">{t}</span>
            </li>
          )}
        </ul>
      </div>
    </section>);

}