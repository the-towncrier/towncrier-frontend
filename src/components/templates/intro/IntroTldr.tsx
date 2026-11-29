import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** "Too long; didn't read" box: the story in three lines. */
export function IntroTldr({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-4xl rounded-[32px] bg-white p-8 shadow-[0_20px_50px_rgba(31,60,136,0.12)] md:p-12">
        <p className="inline-block rounded-full bg-crier px-4 py-1.5 font-mono text-xs text-white">TL;DR · {story.readMinutes} min story</p>
        <h2 className="mt-6 font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em] text-ink md:text-5xl">{story.summary}</h2>
        <ul className="mt-8 space-y-4">
          {story.takeaways.map((t) =>
          <li key={t} className="flex gap-4 border-t border-hair pt-4 text-lg text-ink/80">
              <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-crier" aria-hidden />
              {t}
            </li>
          )}
        </ul>
      </div>
    </section>);

}