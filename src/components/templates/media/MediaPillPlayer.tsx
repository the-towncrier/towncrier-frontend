import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

/** A slim pill player that sticks to the bottom while you read on. */
export function MediaPillPlayer({ story }: TemplateProps) {
  const m = story.media;
  const { playing, t, progress, toggle } = usePlayback(m.seconds);
  return (
    <section className="relative w-full bg-paperwhite px-6 pb-6 pt-16 text-ink md:px-14">
      <div className="mx-auto max-w-2xl space-y-4 pb-10 text-lg leading-relaxed">{story.body.slice(0, 2).map((p, i) => <p key={i}>{p}</p>)}</div>
      <div className="sticky bottom-4 mx-auto flex max-w-md items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-5 text-white shadow-[0_16px_30px_rgba(15,19,28,0.35)]">
        <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-tc-sun text-ink">{playing ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="ml-0.5 h-5 w-5" />}</button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{m.title}</p>
          <div className="mt-1 h-1 rounded-full bg-white/20"><div className="h-full rounded-full bg-criersoft" style={{ width: `${progress * 100}%` }} /></div>
        </div>
        <span className="font-mono text-[11px] text-white/70">{formatTime(t)}</span>
      </div>
    </section>);

}