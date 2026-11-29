import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

/** Now playing on the left, a queue of related stories on the right. */
export function MediaUpNext({ story }: TemplateProps) {
  const m = story.media;
  const { playing, t, progress, toggle } = usePlayback(m.seconds);
  return (
    <section className="grid w-full gap-6 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="rounded-[24px] bg-crier p-6 text-white md:col-span-7">
        <img src={story.image} alt="" className="h-[240px] w-full rounded-[18px] object-cover" />
        <p className="mt-5 font-mono text-xs text-criersoft">Now playing</p>
        <p className="font-tight text-2xl font-bold">{m.title}</p>
        <div className="mt-4 h-1 rounded-full bg-white/20"><div className="h-full rounded-full bg-tc-sun" style={{ width: `${progress * 100}%` }} /></div>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono text-xs">{formatTime(t)} / {m.length}</span>
          <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-crier">{playing ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="ml-0.5 h-5 w-5" />}</button>
        </div>
      </div>
      <div className="md:col-span-5">
        <p className="font-mono text-xs text-crier">Up next</p>
        <ul className="mt-3 space-y-3">
          {story.related.map((r) =>
          <li key={r.title} className="flex items-center gap-4 rounded-[18px] bg-crierlight p-3">
              <img src={r.image} alt="" className="h-16 w-16 rounded-[12px] object-cover" />
              <span><span className="block font-tight font-bold">{r.title}</span><span className="text-xs text-stone">{r.kicker}</span></span>
            </li>
          )}
        </ul>
      </div>
    </section>);

}