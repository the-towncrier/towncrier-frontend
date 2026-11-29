import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

/** A slim player bar that sits inside the reading flow. */
export function MediaMiniPlayer({ story }: TemplateProps) {
  const m = story.media;
  const { playing, t, progress, toggle } = usePlayback(m.seconds);
  return (
    <section className="w-full bg-white px-6 py-12 md:px-14">
      <div className="mx-auto flex max-w-3xl items-center gap-4 rounded-full bg-crier p-2 pr-6 text-white shadow-[0_14px_30px_rgba(31,60,136,0.3)]">
        <img src={story.image} alt="" className="h-12 w-12 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-tight font-bold">{m.title}</p>
          <div className="mt-1 h-1 rounded-full bg-white/25"><div className="h-full rounded-full bg-tc-sun" style={{ width: `${progress * 100}%` }} /></div>
        </div>
        <span className="hidden font-mono text-xs text-criersoft sm:block">{formatTime(t)} / {m.length}</span>
        <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-crier">
          {playing ? <PauseIcon className="h-5 w-5" fill="currentColor" /> : <PlayIcon className="ml-0.5 h-5 w-5" fill="currentColor" />}
        </button>
      </div>
      <p className="mt-3 text-center font-mono text-[11px] text-stone">{m.note}</p>
    </section>);

}