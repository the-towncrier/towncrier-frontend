import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The numbers printed on a till receipt. Wry, memorable. */
export function StatsReceipt({ story }: TemplateProps) {
  return (
    <section className="flex w-full justify-center bg-crier px-6 py-16 md:py-20">
      <div className="w-full max-w-sm bg-white px-6 pb-10 pt-8 font-mono text-sm text-ink shadow-[0_30px_60px_rgba(0,0,0,0.3)] [clip-path:polygon(0_0,100%_0,100%_97%,95%_100%,90%_97%,85%_100%,80%_97%,75%_100%,70%_97%,65%_100%,60%_97%,55%_100%,50%_97%,45%_100%,40%_97%,35%_100%,30%_97%,25%_100%,20%_97%,15%_100%,10%_97%,5%_100%,0_97%)]">
        <p className="text-center text-base font-bold">TOWNCRIER</p>
        <p className="text-center text-xs text-stone">{story.short} · {story.period}</p>
        <p className="my-4 border-t border-dashed border-ink" />
        <ul className="space-y-3">
          {story.stats.map((s) => <li key={s.label} className="flex justify-between gap-4"><span className="uppercase">{s.label}</span><span className="shrink-0 font-bold">{s.value}</span></li>)}
        </ul>
        <p className="my-4 border-t border-dashed border-ink" />
        <p className="text-center text-xs">THANK YOU FOR READING</p>
      </div>
    </section>);

}