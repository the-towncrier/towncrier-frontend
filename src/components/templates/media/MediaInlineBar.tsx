import React from 'react';
import { HeadphonesIcon, PauseIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

/** A one-line "Listen to this story" bar for the top of an article. */
export function MediaInlineBar({ story }: TemplateProps) {
  const m = story.media;
  const { playing, t, progress, toggle } = usePlayback(m.seconds);
  return (
    <section className="w-full bg-white px-6 py-12 md:px-14">
      <button type="button" onClick={toggle} aria-pressed={playing} className="relative flex w-full max-w-2xl items-center gap-3 overflow-hidden rounded-full border border-hair py-3 pl-3 pr-6 text-left transition-colors duration-150 hover:border-crier">
        <span className="absolute inset-y-0 left-0 bg-crierlight" style={{ width: `${progress * 100}%` }} aria-hidden />
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-crier text-white">{playing ? <PauseIcon className="h-4 w-4" /> : <HeadphonesIcon className="h-4 w-4" />}</span>
        <span className="relative flex-1 font-tight font-bold text-ink">{playing ? 'Listening…' : 'Listen to this story'}</span>
        <span className="relative font-mono text-xs text-stone">{playing || t > 0 ? formatTime(t) : m.length}</span>
      </button>
    </section>);

}