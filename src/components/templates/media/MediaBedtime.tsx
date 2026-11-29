import React from 'react';
import { MoonIcon, PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { useNarration } from '../../../contexts/NarrationContext';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

const SPEEDS = [0.75, 1, 1.25];

/** A calm night-time narration player with speed choices. */
export function MediaBedtime({ story }: TemplateProps) {
  const m = story.media;
  const n = useNarration();
  const { playing, t, progress, toggle } = usePlayback(m.seconds);
  return (
    <section className="w-full bg-crierdeep px-6 py-20 text-center text-white">
      <MoonIcon className="mx-auto h-8 w-8 text-criersoft" />
      <p className="mt-4 font-serif text-4xl italic md:text-5xl">{m.title}</p>
      <p className="mt-2 text-criersoft">Read softly · {m.length}</p>
      <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="mx-auto mt-10 flex h-24 w-24 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/30 transition-colors duration-150 hover:bg-white/20">{playing ? <PauseIcon className="h-9 w-9" /> : <PlayIcon className="ml-1 h-9 w-9" />}</button>
      <div className="mx-auto mt-8 h-1 max-w-sm rounded-full bg-white/15"><div className="h-full rounded-full bg-criersoft" style={{ width: `${progress * 100}%` }} /></div>
      <p className="mt-2 font-mono text-xs text-criersoft">{formatTime(t)}</p>
      <div role="radiogroup" aria-label="Speed" className="mx-auto mt-6 inline-flex rounded-full bg-white/10 p-1">
        {SPEEDS.map((s) => <button key={s} type="button" role="radio" aria-checked={n?.rate === s} onClick={() => n?.setRate(s)} className={`h-9 rounded-full px-4 font-mono text-xs ${n?.rate === s ? 'bg-white text-crierdeep' : 'text-white/80'}`}>{s}×</button>)}
      </div>
    </section>);

}