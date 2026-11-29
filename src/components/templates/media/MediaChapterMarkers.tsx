import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

/** A long progress bar split by chapter; jump to any part. */
export function MediaChapterMarkers({ story }: TemplateProps) {
  const m = story.media;
  const { playing, t, progress, toggle, seek } = usePlayback(m.seconds);
  const n = story.chapters.length;
  const current = Math.min(n - 1, Math.floor(progress * n));
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="flex items-center gap-4">
        <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-crier text-white">{playing ? <PauseIcon className="h-7 w-7" fill="currentColor" /> : <PlayIcon className="ml-1 h-7 w-7" fill="currentColor" />}</button>
        <div><p className="font-tight text-2xl font-bold">{m.title}</p><p className="font-mono text-xs text-criersoft">{formatTime(t)} / {m.length}</p></div>
      </div>
      <div className="mt-8 flex gap-1.5">
        {story.chapters.map((c, i) => {
          const fill = Math.max(0, Math.min(1, progress * n - i));
          return (
            <button key={c.title} type="button" onClick={() => seek(i / n)} className="group flex-1 text-left" aria-label={`Jump to ${c.title}`}>
              <span className="block h-2 overflow-hidden rounded-full bg-line"><span className="block h-full bg-criersoft" style={{ width: `${fill * 100}%` }} /></span>
              <span className={`mt-3 block text-xs leading-tight transition-colors ${i === current ? 'text-bone' : 'text-bone/40 group-hover:text-bone/70'}`}>{c.title}</span>
            </button>);

        })}
      </div>
    </section>);

}