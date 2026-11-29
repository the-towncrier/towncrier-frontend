import React from 'react';
import { PrinterIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { TowncrierWordmark } from '../../brand/TowncrierLogo';

/** A one-page summary card the reader can print or save as PDF. */
export function EndingTakeaway({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-16 text-ink md:py-20">
      <article className="mx-auto max-w-2xl rounded-[24px] bg-white p-8 shadow-[0_20px_50px_rgba(31,60,136,0.1)] md:p-10">
        <div className="flex items-center justify-between gap-4">
          <TowncrierWordmark />
          <button type="button" onClick={() => window.print()} className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-crier px-4 text-sm font-bold text-white"><PrinterIcon className="h-4 w-4" />Print or save</button>
        </div>
        <h2 className="mt-8 font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em]">{story.title}</h2>
        <p className="mt-1 font-mono text-xs text-stone">{story.place} · {story.period}</p>
        <p className="mt-5 leading-relaxed text-ink/80">{story.summary}</p>
        <ul className="mt-6 space-y-2 border-t border-hair pt-6">
          {story.takeaways.map((t) => <li key={t} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-crier" aria-hidden /><span>{t}</span></li>)}
        </ul>
      </article>
    </section>);

}